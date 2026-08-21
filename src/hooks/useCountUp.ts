import { useEffect, useRef, useState } from 'react'
import { animate } from 'framer-motion'

/**
 * Counts up to `value` when the element scrolls into view.
 */
export function useCountUp(value: number, duration = 1.6) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true
            const controls = animate(0, value, {
              duration,
              ease: 'easeOut',
              onUpdate: (v) => setDisplay(v),
            })
            return () => controls.stop()
          }
        })
      },
      { threshold: 0.4 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [value, duration])

  return { ref, display }
}
