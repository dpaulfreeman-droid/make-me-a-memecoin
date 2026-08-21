import { motion } from 'framer-motion'
import { TOKEN, TOKENOMICS } from '../lib/token'
import { fmtNumber } from '../lib/utils'

function Donut() {
  const size = 260
  const stroke = 44
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  let offset = 0

  return (
    <div className="relative mx-auto" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#FFE6BF" strokeWidth={stroke} />
        {TOKENOMICS.map((slice) => {
          const len = (slice.value / 100) * c
          const el = (
            <motion.circle
              key={slice.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={slice.color}
              strokeWidth={stroke}
              strokeLinecap="butt"
              strokeDasharray={`${len} ${c - len}`}
              initial={{ strokeDashoffset: c }}
              whileInView={{ strokeDashoffset: -offset }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          )
          offset += len
          return el
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center rotate-0 text-center">
        <span className="font-display text-3xl text-chonk-brown">
          {fmtNumber(TOKEN.totalSupply, { notation: 'compact', maximumFractionDigits: 2 })}
        </span>
        <span className="font-body text-xs font-bold uppercase tracking-widest text-chonk-brown/60">
          Total Supply
        </span>
      </div>
    </div>
  )
}

export default function Tokenomics() {
  return (
    <section id="tokenomics" className="relative py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Chonk<span className="text-chonk-tangerine text-stroke">onomics</span>
          </motion.h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg font-medium text-chonk-brown/70">
            A fair, simple split. No hidden wallets, no funny business — just numbers a cat could
            (almost) understand.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="card flex items-center justify-center py-10"
          >
            <Donut />
          </motion.div>

          <div className="grid gap-4">
            {TOKENOMICS.map((slice, i) => (
              <motion.div
                key={slice.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 rounded-2xl border-4 border-chonk-brown bg-white/90 p-4 shadow-pop-sm"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-chonk-brown font-display text-lg text-white"
                  style={{ backgroundColor: slice.color }}
                >
                  {slice.value}%
                </span>
                <div>
                  <h3 className="font-display text-xl text-chonk-brown">{slice.label}</h3>
                  <p className="font-body text-sm font-medium text-chonk-brown/70">{slice.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
