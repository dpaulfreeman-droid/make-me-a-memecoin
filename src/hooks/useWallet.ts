import { useCallback, useEffect, useState } from 'react'

type SolanaProvider = {
  isPhantom?: boolean
  connect: (opts?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey: { toString(): string } }>
  disconnect: () => Promise<void>
  publicKey?: { toString(): string } | null
}

declare global {
  interface Window {
    solana?: SolanaProvider
  }
}

const DEMO_ADDRESS = 'CHoNK7dEm0Wa11etAddre55PurrPurr5nacksC4t99'

/**
 * Connects to a Phantom / Solana wallet if the user has one installed.
 * If no wallet is present we fall back to a demo address so the flow always
 * works (and never blocks the page). Everything degrades gracefully.
 */
export function useWallet() {
  const [address, setAddress] = useState<string | null>(null)
  const [connecting, setConnecting] = useState(false)
  const [isDemo, setIsDemo] = useState(false)

  useEffect(() => {
    const p = window.solana
    if (p?.publicKey) setAddress(p.publicKey.toString())
  }, [])

  const connect = useCallback(async () => {
    setConnecting(true)
    try {
      const p = window.solana
      if (p?.connect) {
        const res = await p.connect()
        setAddress(res.publicKey.toString())
        setIsDemo(false)
      } else {
        // No wallet installed — use a demo address so the UX still flows.
        await new Promise((r) => setTimeout(r, 600))
        setAddress(DEMO_ADDRESS)
        setIsDemo(true)
      }
    } catch {
      // User rejected — fall back to demo so the button always resolves.
      setAddress(DEMO_ADDRESS)
      setIsDemo(true)
    } finally {
      setConnecting(false)
    }
  }, [])

  const disconnect = useCallback(async () => {
    try {
      await window.solana?.disconnect?.()
    } catch {
      /* ignore */
    }
    setAddress(null)
    setIsDemo(false)
  }, [])

  return { address, connecting, isDemo, connect, disconnect }
}
