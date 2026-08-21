import { motion } from 'framer-motion'
import Mascot from './Mascot'
import PriceTicker from './PriceTicker'
import ContractAddress from './ContractAddress'
import { TOKEN } from '../lib/token'
import { rainCoins } from '../lib/utils'

function Coin({ className, delay = 0 }: { className: string; delay?: number }) {
  return (
    <motion.div
      className={`pointer-events-none absolute ${className}`}
      animate={{ y: [0, -22, 0], rotate: [0, 12, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-chonk-brown bg-gradient-to-br from-chonk-cream to-chonk-orange font-display text-lg text-chonk-brown shadow-pop-sm sm:h-16 sm:w-16">
        🐱
      </div>
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32">
      {/* floating coins */}
      <Coin className="left-[6%] top-[22%] hidden md:block" delay={0} />
      <Coin className="right-[8%] top-[16%] hidden md:block" delay={1.2} />
      <Coin className="left-[12%] bottom-[10%] hidden lg:block" delay={0.6} />
      <Coin className="right-[14%] bottom-[14%] hidden lg:block" delay={1.8} />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-2">
        {/* Left copy */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex"
          >
            <span className="chip">
              <span className="h-2 w-2 rounded-full bg-chonk-mint" /> Live on {TOKEN.chain} · Fair Launch
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-5xl leading-[0.95] tracking-wide text-chonk-brown sm:text-6xl md:text-7xl"
          >
            Meet <span className="text-chonk-tangerine text-stroke">$CHONK</span>
            <br />
            {TOKEN.tagline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto mt-5 max-w-xl font-body text-lg font-medium text-chonk-brown/80 lg:mx-0"
          >
            The thiccest, floofiest cat on the blockchain. Powered by snacks, naps, and an
            unreasonably strong community. No utility, no roadmap to the boardroom — just
            pure, unfiltered <span className="font-bold text-chonk-tangerine">chonk energy</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a href="#buy" onClick={() => rainCoins()} className="btn-pop">
              🚀 Buy $CHONK
            </a>
            <a href="#about" className="btn-ghost">
              Wen Moon? →
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-6 flex justify-center lg:justify-start"
          >
            <ContractAddress />
          </motion.div>
        </div>

        {/* Right visual */}
        <div className="relative flex flex-col items-center gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, type: 'spring', bounce: 0.4 }}
            className="relative"
          >
            <div className="absolute inset-0 -z-10 scale-110 rounded-full bg-chonk-orange/40 blur-3xl" />
            <div className="animate-floaty">
              <Mascot className="h-72 w-72 drop-shadow-2xl sm:h-80 sm:w-80 md:h-96 md:w-96" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <PriceTicker />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
