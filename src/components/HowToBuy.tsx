import { motion } from 'framer-motion'
import { HOW_TO_BUY, TOKEN } from '../lib/token'
import ContractAddress from './ContractAddress'
import { rainCoins } from '../lib/utils'

export default function HowToBuy() {
  return (
    <section id="buy" className="relative py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            How to <span className="text-chonk-tangerine text-stroke">Buy</span>
          </motion.h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg font-medium text-chonk-brown/70">
            Four easy steps between you and maximum chonk. No PhD required.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_TO_BUY.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card relative overflow-hidden"
            >
              <span className="absolute -right-2 -top-4 font-display text-7xl text-chonk-cream">
                {s.step}
              </span>
              <div className="relative">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-chonk-brown bg-chonk-cream text-3xl">
                  {s.icon}
                </div>
                <h3 className="font-display text-2xl text-chonk-brown">{s.title}</h3>
                <p className="mt-2 font-body font-medium text-chonk-brown/70">{s.body}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-12 flex max-w-2xl flex-col items-center gap-5 rounded-3xl border-4 border-chonk-brown bg-chonk-tangerine p-8 text-center shadow-pop"
        >
          <h3 className="font-display text-3xl text-white text-stroke">Ready to get chonky?</h3>
          <ContractAddress compact />
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={TOKEN.socials.dexscreener}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => rainCoins()}
              className="btn-ghost"
            >
              📈 Chart
            </a>
            <a
              href={TOKEN.socials.dexscreener}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => rainCoins()}
              className="btn-pop !bg-chonk-brown"
            >
              🚀 Ape Now
            </a>
          </div>
          <p className="font-body text-sm font-medium text-white/80">
            Always double-check the contract address before you swap. Stay safe, chonker.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
