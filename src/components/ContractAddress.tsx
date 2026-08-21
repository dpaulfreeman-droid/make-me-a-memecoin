import { useState } from 'react'
import { TOKEN } from '../lib/token'
import { popConfetti } from '../lib/utils'

export default function ContractAddress({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(TOKEN.contract)
    } catch {
      /* clipboard blocked — still show feedback */
    }
    setCopied(true)
    popConfetti(0.5, 0.5)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      onClick={copy}
      className={`group flex w-full items-center gap-3 rounded-2xl border-4 border-chonk-brown bg-white/90 px-4 py-3 text-left shadow-pop-sm transition-transform hover:-translate-y-0.5 ${
        compact ? 'max-w-full' : 'max-w-xl'
      }`}
      title="Click to copy contract address"
    >
      <span className="shrink-0 rounded-lg bg-chonk-cream px-2 py-1 font-display text-sm tracking-wide text-chonk-brown">
        CA
      </span>
      <span className="min-w-0 flex-1 truncate font-body text-sm font-bold text-chonk-brown/80 sm:text-base">
        {TOKEN.contract}
      </span>
      <span
        className={`shrink-0 rounded-lg border-2 border-chonk-brown px-2 py-1 font-display text-sm transition-colors ${
          copied ? 'bg-chonk-mint text-chonk-brown' : 'bg-chonk-tangerine text-white group-hover:brightness-105'
        }`}
      >
        {copied ? 'Copied!' : 'Copy'}
      </span>
    </button>
  )
}
