const ITEMS = [
  '🐱 $CHONK',
  'MAXIMUM FLOOF',
  '0% TAX',
  'LP LOCKED',
  'NAP → MOON',
  'DIAMOND PAWS',
  'SNACKS INCLUDED',
  'THE THICC CAT COIN',
  'WAGMEOW',
]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="relative border-y-4 border-chonk-brown bg-chonk-tangerine py-3 overflow-hidden">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span
            key={i}
            className="font-display text-xl tracking-wider text-white text-stroke sm:text-2xl"
          >
            {item}
            <span className="mx-4 text-chonk-cream">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
