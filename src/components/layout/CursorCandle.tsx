import { useEffect, useRef, useState } from 'react'

/**
 * Custom cursor: a small candle-coloured dot trailed by a slower ring.
 * The ring "ignites" when the mouse is over a link / button: it grows, picks
 * up a warm halo, and the dot brightens. Only enabled on devices that
 * actually have a fine pointer + hover — touch devices keep their native
 * behaviour. The native cursor is hidden by the .hh-cursor-on class on <html>.
 */
export default function CursorCandle() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!canHover) return

    setEnabled(true)
    document.documentElement.classList.add('hh-cursor-on')

    let mx = 0
    let my = 0
    let dx = -100
    let dy = -100
    let rx = -100
    let ry = -100
    let raf = 0
    let hasMoved = false

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      if (!hasMoved) {
        // first move: snap both layers in place so we don't see them fly in
        dx = mx
        dy = my
        rx = mx
        ry = my
        hasMoved = true
      }
    }

    const onDown = () => setPressed(true)
    const onUp = () => setPressed(false)

    // Watch any interactive descendant via event delegation.
    const interactiveSelector = 'a, button, [role="button"], [data-cursor="hover"]'
    const onPointerOver = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest(interactiveSelector)) setHovering(true)
    }
    const onPointerOut = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null
      if (t?.closest(interactiveSelector)) setHovering(false)
    }

    const tick = () => {
      // Dot follows fast (snappy); ring trails (gives it weight).
      dx += (mx - dx) * 0.42
      dy += (my - dy) * 0.42
      rx += (mx - rx) * 0.16
      ry += (my - ry) * 0.16

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dx}px, ${dy}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('pointerover', onPointerOver)
    document.addEventListener('pointerout', onPointerOut)
    raf = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('pointerover', onPointerOver)
      document.removeEventListener('pointerout', onPointerOut)
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('hh-cursor-on')
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden
        className={[
          'pointer-events-none fixed left-0 top-0 z-[110] rounded-full border',
          // NOTE: `transform` is intentionally not in the transition list —
          // it is driven on every rAF by the inline style below. Any Tailwind
          // utility that also touches `transform` (e.g. `scale-*`) would race
          // with that inline value and slingshot the ring to the top-left.
          'transition-[width,height,border-color,background,box-shadow,opacity] duration-300 ease-out',
          hovering
            ? 'h-14 w-14 border-candle-400 bg-candle-400/10 shadow-candle'
            : 'h-9 w-9 border-candle-400/60 bg-transparent',
          pressed ? 'opacity-70' : 'opacity-100',
        ].join(' ')}
      />
      <div
        ref={dotRef}
        aria-hidden
        className={[
          'pointer-events-none fixed left-0 top-0 z-[110] rounded-full bg-candle-400',
          'transition-[width,height,opacity] duration-200 ease-out',
          hovering ? 'h-1 w-1 opacity-100' : 'h-1.5 w-1.5 opacity-95',
        ].join(' ')}
        style={{ boxShadow: '0 0 14px rgba(245, 199, 106, 0.65)' }}
      />
    </>
  )
}
