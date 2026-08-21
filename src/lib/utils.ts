import confetti from 'canvas-confetti'

export function fmtNumber(n: number, opts?: Intl.NumberFormatOptions) {
  return new Intl.NumberFormat('en-US', opts).format(n)
}

export function fmtCompact(n: number) {
  return new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n)
}

export function fmtPrice(n: number) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 8, maximumFractionDigits: 8 })
}

export function shortAddr(a: string) {
  return a.length > 12 ? `${a.slice(0, 4)}…${a.slice(-4)}` : a
}

const COLORS = ['#FF6B00', '#FF7EB6', '#3DE6B0', '#7FD1FF', '#9B5DE5', '#FFD166']

/** A satisfying burst of confetti from the pointer / center. */
export function popConfetti(x = 0.5, y = 0.5) {
  confetti({
    particleCount: 90,
    spread: 75,
    startVelocity: 42,
    origin: { x, y },
    colors: COLORS,
    scalar: 1.1,
    disableForReducedMotion: true,
  })
  setTimeout(() => {
    confetti({
      particleCount: 40,
      spread: 110,
      startVelocity: 26,
      origin: { x, y },
      colors: COLORS,
      scalar: 0.9,
      disableForReducedMotion: true,
    })
  }, 120)
}

/** A big raining-cats celebration for the buy CTA. */
export function rainCoins() {
  const end = Date.now() + 1200
  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 60,
      origin: { x: 0, y: 0.9 },
      colors: COLORS,
      disableForReducedMotion: true,
    })
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 60,
      origin: { x: 1, y: 0.9 },
      colors: COLORS,
      disableForReducedMotion: true,
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
}
