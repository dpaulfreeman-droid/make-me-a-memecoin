import { motion } from 'framer-motion'
import Mascot from './Mascot'
import { TOKEN } from '../lib/token'

const SOCIALS = [
  { label: 'X / Twitter', href: TOKEN.socials.x, icon: '𝕏', desc: 'Memes & alpha' },
  { label: 'Telegram', href: TOKEN.socials.telegram, icon: '✈️', desc: 'The main chonk pit' },
  { label: 'Discord', href: TOKEN.socials.discord, icon: '💬', desc: 'Vibe with the fam' },
  { label: 'DEX Screener', href: TOKEN.socials.dexscreener, icon: '📈', desc: 'Watch it (probably) moon' },
]

export default function Community() {
  return (
    <section id="community" className="relative py-20">
      <div className="mx-auto max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] border-4 border-chonk-brown bg-gradient-to-br from-chonk-orange via-chonk-tangerine to-chonk-pink p-8 shadow-pop sm:p-12"
        >
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl text-white text-stroke sm:text-5xl">
                Join the Chonk Fam
              </h2>
              <p className="mt-4 max-w-lg font-body text-lg font-medium text-white/90">
                The community is the whole point. Come for the cat, stay for the friends (and the
                relentless supply of memes). We're online 24/7 because cats don't sleep on a
                schedule.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-3 rounded-2xl border-4 border-chonk-brown bg-white/95 px-4 py-3 shadow-pop-sm transition-transform hover:-translate-y-0.5"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-chonk-brown bg-chonk-cream text-xl">
                      {s.icon}
                    </span>
                    <span className="leading-tight">
                      <span className="block font-display text-lg text-chonk-brown">{s.label}</span>
                      <span className="block font-body text-xs font-bold text-chonk-brown/60">
                        {s.desc}
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="relative flex justify-center">
              <div className="absolute inset-0 -z-0 scale-90 rounded-full bg-white/25 blur-2xl" />
              <div className="animate-wiggle">
                <Mascot className="h-64 w-64 drop-shadow-2xl sm:h-72 sm:w-72" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
