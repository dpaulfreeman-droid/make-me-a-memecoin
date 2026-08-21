import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Mascot from './Mascot'
import { TOKEN } from '../lib/token'
import { shortAddr } from '../lib/utils'
import { useWallet } from '../hooks/useWallet'

const LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Tokenomics', href: '#tokenomics' },
  { label: 'How to Buy', href: '#buy' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Memes', href: '#memes' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { address, connecting, connect, disconnect, isDemo } = useWallet()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`flex items-center justify-between rounded-2xl border-4 border-chonk-brown px-4 py-2 transition-all duration-300 ${
            scrolled ? 'bg-white/90 shadow-pop-sm backdrop-blur' : 'bg-white/60 backdrop-blur'
          }`}
        >
          <a href="#top" className="flex items-center gap-2">
            <Mascot className="h-10 w-10 shrink-0" blink={false} />
            <span className="font-display text-2xl tracking-wide text-chonk-brown">
              ${TOKEN.ticker}
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rounded-xl px-3 py-2 font-body font-bold text-chonk-brown/80 transition-colors hover:bg-chonk-cream hover:text-chonk-brown"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {address ? (
              <button
                onClick={disconnect}
                title={isDemo ? 'Demo wallet (no wallet detected)' : address}
                className="btn-ghost !px-4 !py-2 !text-base"
              >
                <span className="h-2 w-2 rounded-full bg-chonk-mint" />
                {shortAddr(address)}
              </button>
            ) : (
              <button
                onClick={connect}
                disabled={connecting}
                className="btn-pop !px-4 !py-2 !text-base disabled:opacity-70"
              >
                {connecting ? 'Sniffing…' : 'Connect'}
              </button>
            )}

            <button
              onClick={() => setOpen((o) => !o)}
              className="btn-ghost !px-3 !py-2 lg:hidden"
              aria-label="Toggle menu"
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mt-2 grid gap-1 rounded-2xl border-4 border-chonk-brown bg-white/95 p-3 shadow-pop-sm backdrop-blur lg:hidden"
            >
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 font-body font-bold text-chonk-brown hover:bg-chonk-cream"
                >
                  {l.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
