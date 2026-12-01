import { describe, expect, it } from 'vitest'
import { calculateFloatingPosition } from './useFloatingPosition'

const panel = { width: 240, height: 180 }

describe('calculateFloatingPosition', () => {
  it('aligns the logical end and clamps the panel within a narrow viewport', () => {
    const position = calculateFloatingPosition({
      anchor: { left: 280, right: 320, top: 20, bottom: 60, width: 40, height: 40 },
      panel,
      viewportWidth: 320,
      viewportHeight: 640,
      direction: 'ltr',
      side: 'bottom',
      align: 'end',
    })

    expect(position).toMatchObject({ left: 72, top: 68, side: 'bottom' })
  })

  it('resolves logical end to the left edge in RTL', () => {
    const position = calculateFloatingPosition({
      anchor: { left: 150, right: 190, top: 20, bottom: 60, width: 40, height: 40 },
      panel: { width: 160, height: 180 },
      viewportWidth: 360,
      viewportHeight: 640,
      direction: 'rtl',
      side: 'bottom',
      align: 'end',
    })

    expect(position).toMatchObject({ left: 150, top: 68, side: 'bottom' })
  })

  it('flips a bottom panel above its trigger when space is limited', () => {
    const position = calculateFloatingPosition({
      anchor: { left: 240, right: 280, top: 520, bottom: 560, width: 40, height: 40 },
      panel,
      viewportWidth: 360,
      viewportHeight: 600,
      direction: 'ltr',
      side: 'bottom',
      align: 'end',
    })

    expect(position).toMatchObject({ top: 332, side: 'top' })
  })
})
