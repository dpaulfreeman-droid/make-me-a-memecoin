import { motion } from 'framer-motion'

type MascotProps = {
  className?: string
  blink?: boolean
}

/**
 * The $CHONK mascot — a very thicc, very happy orange cat rendered as inline SVG
 * so it stays crisp at any size and inlines cleanly into the single-file build.
 */
export default function Mascot({ className = '', blink = true }: MascotProps) {
  return (
    <motion.svg
      viewBox="0 0 320 320"
      className={className}
      role="img"
      aria-label="Chonk the thicc cat"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="bodyGrad" cx="50%" cy="38%" r="72%">
          <stop offset="0%" stopColor="#FFC38A" />
          <stop offset="60%" stopColor="#FF9A4D" />
          <stop offset="100%" stopColor="#FF6B00" />
        </radialGradient>
        <radialGradient id="cheekGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FF9ECb" />
          <stop offset="100%" stopColor="#FF7EB6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Tail */}
      <motion.path
        d="M250 250 C 320 240 320 160 275 150 C 250 145 250 180 268 185 C 292 192 285 225 245 232 Z"
        fill="url(#bodyGrad)"
        stroke="#5A2E00"
        strokeWidth="7"
        strokeLinejoin="round"
        style={{ transformOrigin: '250px 250px' }}
        animate={{ rotate: [0, 8, 0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Big round body */}
      <ellipse cx="160" cy="215" rx="120" ry="92" fill="url(#bodyGrad)" stroke="#5A2E00" strokeWidth="8" />
      <ellipse cx="160" cy="235" rx="72" ry="52" fill="#FFE7C7" opacity="0.75" />

      {/* Little feet */}
      <ellipse cx="108" cy="298" rx="26" ry="16" fill="url(#bodyGrad)" stroke="#5A2E00" strokeWidth="7" />
      <ellipse cx="212" cy="298" rx="26" ry="16" fill="url(#bodyGrad)" stroke="#5A2E00" strokeWidth="7" />

      {/* Head */}
      <g>
        {/* Ears */}
        <path d="M78 96 L108 148 L58 150 Z" fill="url(#bodyGrad)" stroke="#5A2E00" strokeWidth="7" strokeLinejoin="round" />
        <path d="M242 96 L212 148 L262 150 Z" fill="url(#bodyGrad)" stroke="#5A2E00" strokeWidth="7" strokeLinejoin="round" />
        <path d="M84 108 L102 140 L72 141 Z" fill="#FF7EB6" />
        <path d="M236 108 L218 140 L248 141 Z" fill="#FF7EB6" />

        <circle cx="160" cy="140" r="88" fill="url(#bodyGrad)" stroke="#5A2E00" strokeWidth="8" />

        {/* Stripes */}
        <path d="M160 58 q -10 18 0 34" fill="none" stroke="#E24A00" strokeWidth="6" strokeLinecap="round" />
        <path d="M132 60 q -8 16 0 30" fill="none" stroke="#E24A00" strokeWidth="6" strokeLinecap="round" />
        <path d="M188 60 q 8 16 0 30" fill="none" stroke="#E24A00" strokeWidth="6" strokeLinecap="round" />

        {/* Cheeks */}
        <circle cx="108" cy="160" r="26" fill="url(#cheekGrad)" />
        <circle cx="212" cy="160" r="26" fill="url(#cheekGrad)" />

        {/* Eyes */}
        <g>
          <motion.g
            style={{ transformOrigin: '128px 140px' }}
            animate={blink ? { scaleY: [1, 1, 0.1, 1] } : {}}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
          >
            <ellipse cx="128" cy="140" rx="14" ry="20" fill="#5A2E00" />
            <circle cx="133" cy="133" r="5" fill="#fff" />
          </motion.g>
          <motion.g
            style={{ transformOrigin: '192px 140px' }}
            animate={blink ? { scaleY: [1, 1, 0.1, 1] } : {}}
            transition={{ duration: 4, repeat: Infinity, times: [0, 0.9, 0.95, 1] }}
          >
            <ellipse cx="192" cy="140" rx="14" ry="20" fill="#5A2E00" />
            <circle cx="197" cy="133" r="5" fill="#fff" />
          </motion.g>
        </g>

        {/* Nose + mouth */}
        <path d="M152 164 L168 164 L160 172 Z" fill="#FF7EB6" stroke="#5A2E00" strokeWidth="3" strokeLinejoin="round" />
        <path d="M160 172 q -12 12 -24 4" fill="none" stroke="#5A2E00" strokeWidth="4" strokeLinecap="round" />
        <path d="M160 172 q 12 12 24 4" fill="none" stroke="#5A2E00" strokeWidth="4" strokeLinecap="round" />

        {/* Whiskers */}
        <g stroke="#5A2E00" strokeWidth="3" strokeLinecap="round">
          <path d="M96 156 L52 148" />
          <path d="M96 166 L54 172" />
          <path d="M224 156 L268 148" />
          <path d="M224 166 L266 172" />
        </g>
      </g>
    </motion.svg>
  )
}
