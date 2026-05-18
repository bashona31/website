# Arc Testnet - Web3 Bridge & NFT Platform

A premium futuristic Web3 bridge + NFT platform built with Next.js 15, featuring a dark cyberpunk UI with glassmorphism, neon gradients, and smooth animations.

![Arc Testnet](https://img.shields.io/badge/Arc-Testnet-purple)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8)

## Features

### Cross-Chain Bridge
- Bridge assets between Arc Testnet and Sepolia
- Real-time gas estimation
- Transaction progress tracking
- Multiple token support (ETH, USDC, USDT, ARC)

### NFT Studio
- Drag-and-drop image upload
- NFT metadata editor with properties
- Multi-chain minting (Arc Testnet / Sepolia)
- IPFS metadata storage
- Success animations

### Dashboard
- Animated statistics
- Network status indicators
- Transaction history with filters
- NFT gallery with chain badges

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS with custom cyberpunk theme
- **Animations:** Framer Motion
- **Web3:** wagmi, viem, RainbowKit
- **State:** React hooks

## Design System

- Dark mode with purple/blue/cyan neon accents
- Glassmorphism cards with subtle borders
- Animated particle backgrounds
- Floating gradient orbs
- 24px rounded corners
- Responsive mobile-first layout

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Landing page
│   ├── bridge/           # Bridge interface
│   ├── nft-studio/       # NFT minting
│   ├── my-nfts/          # NFT gallery
│   └── transactions/     # Transaction history
├── components/
│   ├── ui/               # Reusable UI components
│   ├── layout/           # Layout components
│   ├── bridge/           # Bridge-specific components
│   └── nft/              # NFT-specific components
├── lib/                  # Chains, tokens config
├── providers/            # Web3 providers
└── styles/               # Global CSS
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing with hero, stats, features |
| Bridge | `/bridge` | Cross-chain bridge interface |
| NFT Studio | `/nft-studio` | Create and mint NFTs |
| My NFTs | `/my-nfts` | View NFT collection |
| Transactions | `/transactions` | Transaction history |

## License

MIT
