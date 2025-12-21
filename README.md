# Rackd - Social Betting for Fitness

A mobile-first social betting app for fitness challenges, built on Base. Bet on fitness challenges with friends using USDC.

## Features

- **Challenge Feed**: Browse and participate in fitness challenges
- **Create Challenges**: Set up your own fitness challenges with stakes
- **Smart Contract Integration**: All bets are secured on-chain using Base
- **USDC Betting**: Place YES/NO bets using USDC
- **Farcaster Frame**: Share challenges via Farcaster frames
- **5% Platform Fee**: Transparent fee structure

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Blockchain**: Base Network
- **Smart Contracts**: Solidity (Rackd.sol)
- **Wallet Integration**: OnchainKit, wagmi, viem
- **Deployment**: Vercel

## Smart Contract

**Contract Address**: `0x2c1229EfFA60545F049d904E2534F46dD72840f6` (Base)

The contract handles:
- Fund escrow for all bets
- Admin resolution of challenges
- 5% platform fee collection
- Proportional payouts to winners

## Getting Started

### Prerequisites

- Node.js 18+
- Base app account
- A [Farcaster](https://farcaster.xyz/) account
- [Vercel](https://vercel.com/) account for hosting
- [Coinbase Developer Platform](https://portal.cdp.coinbase.com/) Client API Key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/danbuildss/rackd.git
cd rackd
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables

Create a `.env.local` file:
```bash
NEXT_PUBLIC_PROJECT_NAME="Rackd"
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_cdp_api_key_here
NEXT_PUBLIC_URL=https://your-vercel-url.vercel.app
```

4. Run locally:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Project Structure

```
rackd/
├── app/                    # Next.js app directory
│   ├── api/               # API routes (Farcaster frames)
│   ├── create/            # Create challenge page
│   └── page.tsx           # Homepage with challenge feed
├── components/             # React components
│   ├── ChallengeCard.tsx  # Challenge display card
│   ├── TransactionButton.tsx # USDC approval & betting
│   └── WalletConnect.tsx  # Wallet connection UI
├── contracts/              # Smart contracts
│   └── Rackd.sol          # Main betting contract
├── lib/                    # Utilities
│   ├── contract-abi.ts   # Contract ABI
│   ├── wagmi-config.ts   # Wagmi configuration
│   └── types.ts           # TypeScript types
└── public/                 # Static assets
```

## Design System

- **Background**: #09090B (Black)
- **Primary Button**: #D2F800 (Neon Green) with Black text
- **Font**: Inter (sans-serif)
- **Border Radius**: xl (1rem)

## Smart Contract Functions

### Public Functions
- `createChallenge()` - Create a new challenge
- `placeBet()` - Place a YES or NO bet
- `claimWinnings()` - Claim winnings after resolution
- `cancelChallenge()` - Cancel and refund (creator/admin only)

### Admin Functions
- `resolveChallenge()` - Resolve challenge and collect fees
- `withdrawFees()` - Withdraw collected fees
- `setAdmin()` - Change admin address (owner only)

## Deployment

### Deploy to Vercel

1. Push to GitHub (this repository)
2. Connect to Vercel
3. Vercel will automatically deploy

### Update Environment Variables in Vercel

Add these in your Vercel project settings:
- `NEXT_PUBLIC_PROJECT_NAME`
- `NEXT_PUBLIC_ONCHAINKIT_API_KEY`
- `NEXT_PUBLIC_URL`

## Account Association

The app is configured with Farcaster account association for Mini App functionality. The configuration is in `minikit.config.ts`.

## Testing

1. Connect your wallet (Coinbase Wallet recommended)
2. Create a challenge
3. Place bets on challenges
4. Test the Farcaster Frame at `/api/frame`

## Learn More

- [Base Documentation](https://docs.base.org)
- [OnchainKit Documentation](https://onchainkit.xyz)
- [Farcaster Mini Apps](https://miniapps.farcaster.xyz)

## License

MIT
