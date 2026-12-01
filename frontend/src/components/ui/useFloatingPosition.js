import { useLayoutEffect, useState } from 'react'

const VIEWPORT_PADDING = 8
const POSITION_GAP = 8

function clamp(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), Math.max(minimum, maximum))
}

function oppositeSide(side) {
  return {
    top: 'bottom',
    bottom: 'top',
    left: 'right',
    right: 'left',
  }[side]
}

function availableSpace(side, anchor, viewportWidth, viewportHeight, padding, gap) {
  if (side === 'top') return anchor.top - gap - padding
  if (side === 'bottom') return viewportHeight - anchor.bottom - gap - padding
  if (side === 'left') return anchor.left - gap - padding
  return viewportWidth - anchor.right - gap - padding
}

export function calculateFloatingPosition({
  anchor,
  panel,
  viewportWidth,
  viewportHeight,
  direction = 'ltr',
  side = 'bottom',
  align = 'end',
  gap = POSITION_GAP,
  padding = VIEWPORT_PADDING,
}) {
  const horizontalAlign = align === 'right'
    ? 'end'
    : align === 'left'
      ? 'start'
      : align
  const resolvedAlign = horizontalAlign === 'start'
    ? direction === 'rtl' ? 'right' : 'left'
    : horizontalAlign === 'end'
      ? direction === 'rtl' ? 'left' : 'right'
      : 'center'
  const otherSide = oppositeSide(side)
  const preferredSpace = availableSpace(side, anchor, viewportWidth, viewportHeight, padding, gap)
  const otherSpace = availableSpace(otherSide, anchor, viewportWidth, viewportHeight, padding, gap)
  const panelPrimarySize = side === 'top' || side === 'bottom' ? panel.height : panel.width
  const finalSide = preferredSpace >= panelPrimarySize || otherSpace <= preferredSpace
    ? side
    : otherSide
  const maxHeight = Math.max(0, Math.min(
    panel.height,
    viewportHeight - padding * 2,
    finalSide === 'top'
      ? anchor.top - gap - padding
      : finalSide === 'bottom'
        ? viewportHeight - anchor.bottom - gap - padding
        : viewportHeight - padding * 2,
  ))

  let left
  let top
  if (finalSide === 'bottom') {
    top = anchor.bottom + gap
  } else if (finalSide === 'top') {
    top = anchor.top - Math.min(panel.height, maxHeight) - gap
  } else {
    top = anchor.top + (anchor.height - panel.height) / 2
  }

  if (finalSide === 'left') {
    left = anchor.left - panel.width - gap
  } else if (finalSide === 'right') {
    left = anchor.right + gap
  } else if (resolvedAlign === 'left') {
    left = anchor.left
  } else if (resolvedAlign === 'right') {
    left = anchor.right - panel.width
  } else {
    left = anchor.left + (anchor.width - panel.width) / 2
  }

  return {
    left: clamp(left, padding, viewportWidth - panel.width - padding),
    top: clamp(top, padding, viewportHeight - Math.min(panel.height, maxHeight) - padding),
    maxHeight,
    side: finalSide,
  }
}

export function useFloatingPosition({
  open,
  anchorRef,
  panelRef,
  side = 'bottom',
  align = 'end',
}) {
  const [position, setPosition] = useState(null)

  useLayoutEffect(() => {
    if (!open) return undefined

    const anchorElement = anchorRef.current
    const panelElement = panelRef.current
    if (!anchorElement || !panelElement) return undefined

    function updatePosition() {
      const anchor = anchorElement.getBoundingClientRect()
      const panel = panelElement.getBoundingClientRect()
      const viewport = window.visualViewport
      const viewportWidth = viewport?.width || document.documentElement.clientWidth || window.innerWidth
      const viewportHeight = viewport?.height || document.documentElement.clientHeight || window.innerHeight
      const direction = window.getComputedStyle(anchorElement).direction || document.documentElement.dir
      if (panel.width === 0 && panel.height === 0) return
      setPosition(calculateFloatingPosition({
        anchor,
        panel,
        viewportWidth,
        viewportHeight,
        direction,
        side,
        align,
      }))
    }

    const requestFrame = window.requestAnimationFrame || ((callback) => window.setTimeout(callback, 0))
    const cancelFrame = window.cancelAnimationFrame || window.clearTimeout
    const initialFrame = requestFrame(updatePosition)
    window.addEventListener('resize', updatePosition)
    window.addEventListener('scroll', updatePosition, true)
    window.visualViewport?.addEventListener('resize', updatePosition)
    window.visualViewport?.addEventListener('scroll', updatePosition)
    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(updatePosition)
    resizeObserver?.observe(anchorElement)
    resizeObserver?.observe(panelElement)

    return () => {
      cancelFrame(initialFrame)
      window.removeEventListener('resize', updatePosition)
      window.removeEventListener('scroll', updatePosition, true)
      window.visualViewport?.removeEventListener('resize', updatePosition)
      window.visualViewport?.removeEventListener('scroll', updatePosition)
      resizeObserver?.disconnect()
    }
  }, [align, anchorRef, open, panelRef, side])

  return position
}
