import Mascot from './Mascot'
import { TOKEN } from '../lib/token'

export default function Footer() {
  return (
    <footer className="relative border-t-4 border-chonk-brown bg-white/70 py-10 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center gap-6 text-center">
          <a href="#top" className="flex items-center gap-2">
            <Mascot className="h-12 w-12" blink={false} />
            <span className="font-display text-3xl text-chonk-brown">${TOKEN.ticker}</span>
          </a>

          <p className="max-w-2xl font-body text-sm font-medium text-chonk-brown/60">
            <strong>Disclaimer:</strong> ${TOKEN.ticker} is a meme. This website is a demo project and the
            token, contract address, and statistics shown are fictional. Nothing here is financial
            advice. Cryptocurrencies — especially memecoins — are extremely volatile and risky. Never
            invest more than you can afford to lose, and always do your own research.
          </p>

          <div className="flex flex-wrap justify-center gap-4 font-body text-sm font-bold text-chonk-brown/70">
            <a href={TOKEN.socials.x} target="_blank" rel="noreferrer noopener" className="hover:text-chonk-tangerine">
              X
            </a>
            <a href={TOKEN.socials.telegram} target="_blank" rel="noreferrer noopener" className="hover:text-chonk-tangerine">
              Telegram
            </a>
            <a href={TOKEN.socials.discord} target="_blank" rel="noreferrer noopener" className="hover:text-chonk-tangerine">
              Discord
            </a>
            <a href={TOKEN.socials.dexscreener} target="_blank" rel="noreferrer noopener" className="hover:text-chonk-tangerine">
              Chart
            </a>
          </div>

          <p className="font-body text-xs font-bold uppercase tracking-widest text-chonk-brown/40">
            © {TOKEN.launchYear} ${TOKEN.ticker} · Made with 🐱 & snacks · WAGMEOW
          </p>
        </div>
      </div>
    </footer>
  )
}
