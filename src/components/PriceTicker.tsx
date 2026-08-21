import { useLivePrice } from '../hooks/useLivePrice'
import { fmtPrice } from '../lib/utils'

function Sparkline({ points }: { points: number[] }) {
  if (points.length < 2) return null
  const w = 240
  const h = 64
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1
  const step = w / (points.length - 1)
  const coords = points.map((p, i) => [i * step, h - ((p - min) / range) * (h - 8) - 4])
  const d = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ')
  const area = `${d} L${w} ${h} L0 ${h} Z`
  const up = points[points.length - 1] >= points[0]
  const stroke = up ? '#0F9D58' : '#E24A00'
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-16 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.35" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#spark)" />
      <path d={d} fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function PriceTicker() {
  const { price, history, changePct } = useLivePrice()
  const up = changePct >= 0

  return (
    <div className="card w-full max-w-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-3 w-3">
            <span className="absolute inline-flex h-3 w-3 animate-ping rounded-full bg-chonk-mint opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-chonk-mint" />
          </span>
          <span className="font-body text-sm font-bold uppercase tracking-widest text-chonk-brown/60">
            Live Price
          </span>
        </div>
        <span
          className={`rounded-full border-2 border-chonk-brown px-2 py-0.5 font-display text-sm ${
            up ? 'bg-chonk-mint text-chonk-brown' : 'bg-chonk-ember text-white'
          }`}
        >
          {up ? '▲' : '▼'} {Math.abs(changePct).toFixed(2)}%
        </span>
      </div>

      <div className="mt-2 font-display text-3xl tabular-nums text-chonk-brown">
        {fmtPrice(price)}
      </div>

      <div className="mt-1">
        <Sparkline points={history.map((h) => h.p)} />
      </div>

      <div className="mt-1 flex items-center justify-between font-body text-xs font-bold text-chonk-brown/60">
        <span>Market Cap ~ ${(price * 420_690_000_000).toLocaleString('en-US', { maximumFractionDigits: 0 })}</span>
        <span>24h</span>
      </div>
    </div>
  )
}
