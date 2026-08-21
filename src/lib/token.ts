export const TOKEN = {
  name: 'Chonk',
  ticker: 'CHONK',
  tagline: 'The Thicc Cat Coin',
  chain: 'Solana',
  // A believable-looking (fake) contract address for the demo.
  contract: 'CHoNKm3owf1nGpurr5nApZZzZ4snacksC4tC01n999',
  totalSupply: 420_690_000_000,
  launchYear: 2025,
  socials: {
    x: 'https://x.com',
    telegram: 'https://telegram.org',
    discord: 'https://discord.com',
    dexscreener: 'https://dexscreener.com',
  },
} as const

export const TOKENOMICS = [
  { label: 'Liquidity Pool', value: 50, color: '#FF6B00', note: 'Locked & burned. No rug, only floof.' },
  { label: 'Community Airdrops', value: 25, color: '#FF7EB6', note: 'For the chonkiest holders.' },
  { label: 'Treasury & CEX', value: 15, color: '#7FD1FF', note: 'Listings, tools & partnerships.' },
  { label: 'Snack Fund (Marketing)', value: 10, color: '#3DE6B0', note: 'Memes cost money, apparently.' },
] as const

export const STATS = [
  { label: 'Holders', value: 42069, suffix: '+', prefix: '' },
  { label: 'Naps Taken', value: 1000000, suffix: '+', prefix: '' },
  { label: 'Snacks Eaten', value: 88, suffix: 'M', prefix: '' },
  { label: 'Buy Tax', value: 0, suffix: '%', prefix: '' },
] as const

export const HOW_TO_BUY = [
  {
    step: 1,
    title: 'Get a Wallet',
    body: 'Download Phantom or any Solana wallet. Fund it with a little SOL. Congrats, you are now a certified degen.',
    icon: '👛',
  },
  {
    step: 2,
    title: 'Load Up on SOL',
    body: 'Buy SOL on any exchange and send it to your wallet. You only need enough for a bag and gas.',
    icon: '💰',
  },
  {
    step: 3,
    title: 'Swap for $CHONK',
    body: 'Head to your favorite DEX, paste the $CHONK contract, and swap your SOL for pure, thicc feline energy.',
    icon: '🔄',
  },
  {
    step: 4,
    title: 'Hold & Chonk',
    body: 'Diamond paws only. Watch the chart, ignore the FUD, and let the cat cook. Snacks not included.',
    icon: '💎',
  },
] as const

export const ROADMAP = [
  {
    phase: 'Phase 1',
    name: 'The Awakening',
    done: true,
    items: ['Fair launch on Solana', 'Website & meme cannon online', 'First 5,000 chonkers', 'CoinGecko / CMC listings'],
  },
  {
    phase: 'Phase 2',
    name: 'The Feast',
    done: true,
    items: ['10,000+ holders', 'Trending on DEX Screener', 'Community meme contests', 'First CEX listing'],
  },
  {
    phase: 'Phase 3',
    name: 'Maximum Chonk',
    done: false,
    items: ['Chonk NFT collection', 'Merch store (tiny hats)', 'Tier-1 exchange listings', 'Charity: feed real cats 🐱'],
  },
  {
    phase: 'Phase 4',
    name: 'To The Litterbox & Beyond',
    done: false,
    items: ['$CHONK mobile game', 'DAO governance (cats vote)', 'Global chonk domination', 'Nap. Repeat.'],
  },
] as const

export const FAQ = [
  {
    q: 'Is $CHONK going to make me rich?',
    a: 'We are a coin with a picture of a fat cat. This is not financial advice. Memecoins are extremely risky and you can lose everything. Only ape what you can afford to lose, and always DYOR.',
  },
  {
    q: 'What is the total supply?',
    a: '420,690,000,000 $CHONK. A perfectly balanced number, as all things should be. No mint authority, so the supply can never increase.',
  },
  {
    q: 'Is the liquidity locked?',
    a: 'In this demo the liquidity is described as locked and burned. On a real launch you should always verify LP lock and contract details yourself on-chain.',
  },
  {
    q: 'Is this a real token I can buy?',
    a: 'Nope! This is a fun demo project showing off a memecoin website. The contract address is fictional. Do not send real money anywhere based on this site.',
  },
  {
    q: 'Why a cat?',
    a: 'Because dogs have had their turn. It is the age of the chonk. Long live the floof.',
  },
] as const
