# 🐱 $CHONK — The Thicc Cat Coin

A polished, single-page **memecoin website** built with Vite + React + TypeScript + Tailwind CSS.

> ⚠️ **This is a demo.** $CHONK is not a real token. The contract address and all
> stats are fictional. Nothing here is financial advice.

## ✨ Features

- **Animated hero** with a hand-built SVG cat mascot, floating coins & motion
- **Simulated live price ticker** with a real-time sparkline chart & market cap
- **Connect Wallet** button (uses Phantom / `window.solana` if installed, gracefully
  falls back to a demo wallet otherwise)
- **Copy-to-clipboard contract address** with confetti feedback
- **Chonkonomics** animated donut chart
- **How to Buy**, **Roadmap ("Chonkmap")**, and **FAQ accordion**
- **Meme generator** that remixes a gallery of meme cards on the fly
- **Community** hub with social links
- Fully **responsive**, custom fonts embedded as base64 (works offline)

## 🚀 Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build → dist/
```

## 📦 Single-file preview

```bash
npm run build:preview   # → dist-preview/index.html (everything inlined, zero external requests)
```

## 🛠️ Tech

React 18 · TypeScript · Vite 5 · Tailwind CSS 3 · Framer Motion · canvas-confetti
