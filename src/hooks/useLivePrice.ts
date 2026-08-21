import { useEffect, useRef, useState } from 'react'

export type PricePoint = { t: number; p: number }

/**
 * Simulates a live memecoin price with a jittery random walk and an upward
 * meme-bias. Purely client-side — no network calls, so it works in the
 * standalone single-file preview.
 */
export function useLivePrice(start = 0.00004269) {
  const [price, setPrice] = useState(start)
  const [history, setHistory] = useState<PricePoint[]>(() => {
    const now = Date.now()
    const pts: PricePoint[] = []
    let p = start
    for (let i = 60; i >= 0; i--) {
      p = Math.max(0.000001, p * (1 + (Math.random() - 0.48) * 0.06))
      pts.push({ t: now - i * 1000, p })
    }
    return pts
  })
  const priceRef = useRef(start)

  useEffect(() => {
    priceRef.current = history[history.length - 1]?.p ?? start
    setPrice(priceRef.current)
    const id = setInterval(() => {
      const drift = (Math.random() - 0.47) * 0.05
      const next = Math.max(0.000001, priceRef.current * (1 + drift))
      priceRef.current = next
      setPrice(next)
      setHistory((h) => [...h.slice(-120), { t: Date.now(), p: next }])
    }, 1400)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const first = history[0]?.p ?? start
  const changePct = ((price - first) / first) * 100

  return { price, history, changePct }
}
