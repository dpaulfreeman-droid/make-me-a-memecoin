/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Luckiest Guy"', 'system-ui', 'sans-serif'],
        body: ['"Baloo 2"', 'system-ui', 'sans-serif'],
      },
      colors: {
        chonk: {
          cream: '#FFF3D6',
          orange: '#FF8A3D',
          tangerine: '#FF6B00',
          ember: '#E24A00',
          brown: '#5A2E00',
          pink: '#FF7EB6',
          mint: '#3DE6B0',
          sky: '#7FD1FF',
          purple: '#9B5DE5',
        },
      },
      boxShadow: {
        pop: '0 8px 0 0 rgba(90,46,0,0.9)',
        'pop-sm': '0 4px 0 0 rgba(90,46,0,0.9)',
        glow: '0 0 60px -10px rgba(255,138,61,0.8)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(3deg)' },
        },
        spinslow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(4deg)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        blink: {
          '0%, 90%, 100%': { transform: 'scaleY(1)' },
          '95%': { transform: 'scaleY(0.1)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        spinslow: 'spinslow 14s linear infinite',
        wiggle: 'wiggle 2.5s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
        blink: 'blink 5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
