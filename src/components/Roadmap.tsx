import { motion } from 'framer-motion'
import { ROADMAP } from '../lib/token'

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            The <span className="text-chonk-tangerine text-stroke">Chonkmap</span>
          </motion.h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg font-medium text-chonk-brown/70">
            A roadmap so ambitious it needed a nap halfway through. Here's where the cat is headed.
          </p>
        </div>

        <div className="relative mt-14">
          {/* center line */}
          <div className="absolute left-4 top-0 h-full w-1 rounded-full bg-chonk-brown/20 md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-8">
            {ROADMAP.map((phase, i) => {
              const left = i % 2 === 0
              return (
                <motion.div
                  key={phase.phase}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.05 }}
                  className={`relative flex ${left ? 'md:justify-start' : 'md:justify-end'}`}
                >
                  {/* node */}
                  <span
                    className={`absolute left-4 top-6 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border-4 border-chonk-brown md:left-1/2 ${
                      phase.done ? 'bg-chonk-mint' : 'bg-white'
                    }`}
                  >
                    {phase.done && <span className="text-xs">✓</span>}
                  </span>

                  <div
                    className={`ml-10 w-full md:ml-0 md:w-[46%] ${left ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}
                  >
                    <div className="card">
                      <div className="flex items-center justify-between">
                        <span className="chip">{phase.phase}</span>
                        <span
                          className={`rounded-full border-2 border-chonk-brown px-3 py-0.5 font-display text-xs ${
                            phase.done ? 'bg-chonk-mint text-chonk-brown' : 'bg-chonk-cream text-chonk-brown/70'
                          }`}
                        >
                          {phase.done ? 'Done' : 'Soon™'}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl text-chonk-brown">{phase.name}</h3>
                      <ul className="mt-3 space-y-2">
                        {phase.items.map((item) => (
                          <li key={item} className="flex items-start gap-2 font-body font-medium text-chonk-brown/80">
                            <span className={phase.done ? 'text-chonk-mint' : 'text-chonk-orange'}>
                              {phase.done ? '✓' : '◆'}
                            </span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
