import { useState, useRef, useId, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../utils/cn'
import { useFloatingPosition } from './useFloatingPosition'

function Tooltip({
  content,
  children,
  position = 'top',
  delay = 150,
  className,
}) {
  const [isVisible, setIsVisible] = useState(false)
  const timeoutRef = useRef(null)
  const tooltipId = useId()
  const triggerRef = useRef(null)
  const tooltipRef = useRef(null)
  const positionStyle = useFloatingPosition({
    open: isVisible,
    anchorRef: triggerRef,
    panelRef: tooltipRef,
    side: position,
    align: 'center',
  })

  const showTooltip = () => {
    timeoutRef.current = setTimeout(() => {
      setIsVisible(true)
    }, delay)
  }

  const hideTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    setIsVisible(false)
  }

  // Dismiss tooltip on Escape key
  useEffect(() => {
    if (!isVisible) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        hideTooltip()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isVisible])

  if (!content) return children

  return (
    <>
    <div
      ref={triggerRef}
      className="inline-flex"
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      <div
        className="inline-flex"
        aria-describedby={isVisible ? tooltipId : undefined}
      >
        {children}
      </div>

      {isVisible && typeof document !== 'undefined' && createPortal(
        <div
          ref={tooltipRef}
          id={tooltipId}
          role="tooltip"
          style={{
            position: 'fixed',
            left: positionStyle?.left ?? 8,
            top: positionStyle?.top ?? 8,
            maxHeight: positionStyle?.maxHeight,
          }}
          className={cn(
            'pointer-events-none z-50 max-w-[calc(100vw-1rem)] whitespace-normal rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-medium text-white shadow-md animate-in fade-in zoom-in-95 duration-150',
            className,
          )}
        >
          {content}
        </div>,
        document.body,
      )}
    </div>
    </>
  )
}

export default Tooltip
