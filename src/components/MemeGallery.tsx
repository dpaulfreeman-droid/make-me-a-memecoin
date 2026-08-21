import { useState } from 'react'
import { motion } from 'framer-motion'
import Mascot from './Mascot'
import { popConfetti } from '../lib/utils'

const CAPTIONS = [
  ['ME:', 'buying the dip'],
  ['PORTFOLIO:', 'down 90%'],
  ['STILL', 'holding'],
  ['WHEN', 'green candle'],
  ['ONE MORE', 'snack'],
  ['CANNOT', 'be un-chonked'],
  ['WAGMEOW', 'always'],
  ['NAP NOW', 'moon later'],
  ['DIAMOND', 'paws only'],
  ['SIR THIS IS', 'a litterbox'],
  ['FEW', 'understand'],
  ['GM', 'chonkers'],
]

const BGS = [
  'from-chonk-orange to-chonk-ember',
  'from-chonk-pink to-chonk-purple',
  'from-chonk-sky to-chonk-mint',
  'from-chonk-tangerine to-chonk-pink',
  'from-chonk-mint to-chonk-sky',
  'from-chonk-purple to-chonk-tangerine',
]

function MemeCard({ top, bottom, bg, i }: { top: string; bottom: string; bg: string; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: (i % 6) * 0.05 }}
      whileHover={{ rotate: i % 2 ? -2 : 2, scale: 1.03 }}
      className={`relative flex aspect-square flex-col items-center justify-between overflow-hidden rounded-3xl border-4 border-chonk-brown bg-gradient-to-br ${bg} p-4 shadow-pop-sm`}
    >
      <span className="w-full text-center font-display text-xl text-white text-stroke sm:text-2xl">
        {top}
      </span>
      <Mascot className="h-24 w-24 drop-shadow-lg sm:h-28 sm:w-28" blink={false} />
      <span className="w-full text-center font-display text-xl text-white text-stroke sm:text-2xl">
        {bottom}
      </span>
    </motion.div>
  )
}

export default function MemeGallery() {
  const [memes, setMemes] = useState(() =>
    CAPTIONS.slice(0, 6).map((c, i) => ({ top: c[0], bottom: c[1], bg: BGS[i % BGS.length] })),
  )

  const shuffle = () => {
    const shuffled = [...CAPTIONS].sort(() => Math.random() - 0.5).slice(0, 6)
    setMemes(
      shuffled.map((c) => ({
        top: c[0],
        bottom: c[1],
        bg: BGS[Math.floor(Math.random() * BGS.length)],
      })),
    )
    popConfetti(0.5, 0.4)
  }

  return (
    <section id="memes" className="relative py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            The <span className="text-chonk-tangerine text-stroke">Meme</span> Machine
          </motion.h2>
          <p className="max-w-2xl font-body text-lg font-medium text-chonk-brown/70">
            Our finest research & development. Hit the button to remix the collection.
          </p>
          <button onClick={shuffle} className="btn-pop">
            🎲 Generate Fresh Memes
          </button>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
          {memes.map((m, i) => (
            <MemeCard key={`${m.top}-${i}`} top={m.top} bottom={m.bottom} bg={m.bg} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
