import { motion } from 'framer-motion'
import { STATS } from '../lib/token'
import { useCountUp } from '../hooks/useCountUp'
import { fmtCompact } from '../lib/utils'

function Stat({ label, value, suffix }: { label: string; value: number; suffix: string }) {
  const { ref, display } = useCountUp(value)
  const shown = value >= 100000 ? fmtCompact(display) : Math.round(display).toLocaleString('en-US')
  return (
    <div className="card flex flex-col items-center py-6 text-center">
      <span ref={ref} className="font-display text-4xl text-chonk-tangerine sm:text-5xl">
        {shown}
        {suffix}
      </span>
      <span className="mt-1 font-body text-sm font-bold uppercase tracking-widest text-chonk-brown/60">
        {label}
      </span>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            What is <span className="text-chonk-tangerine text-stroke">$CHONK</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-5 font-body text-lg font-medium text-chonk-brown/80"
          >
            $CHONK is a community-owned memecoin built for people who like two things: cats and
            going up. There's no CEO, no venture capital, and absolutely no plans to disrupt the
            enterprise SaaS market. Just a very large cat, a very online community, and a shared
            dream of a comfier tomorrow.
          </motion.p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Stat label={s.label} value={s.value} suffix={s.suffix} />
            </motion.div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:gap-6 md:grid-cols-3">
          {[
            { icon: '🔒', title: 'LP Locked & Burned', body: 'Liquidity is locked and the mint authority is revoked. The cat cannot be un-chonked.' },
            { icon: '🤝', title: '100% Community', body: 'No team tokens hoarded in a dark alley. This coin belongs to the chonkers.' },
            { icon: '🧾', title: '0% Taxes', body: 'Buy and sell freely. Keep every last crumb. Taxes are for kibble, not degens.' },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card"
            >
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-chonk-brown bg-chonk-cream text-3xl">
                {f.icon}
              </div>
              <h3 className="font-display text-2xl text-chonk-brown">{f.title}</h3>
              <p className="mt-2 font-body font-medium text-chonk-brown/70">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
