# Rackd Smart Contract

## Overview

The Rackd smart contract is a decentralized betting platform for fitness challenges built on Base. It handles fund escrow, bet resolution, and fee collection.

## Features

- **Fund Escrow**: All bets are held in the contract until resolution
- **Admin Resolution**: Admin can resolve challenges after the deadline
- **5% Fee**: Platform takes 5% fee from the total pool
- **Proportional Payouts**: Winners receive payouts proportional to their bet size
- **Cancellation**: Challenges can be cancelled by creator or admin (before deadline)

## Contract Functions

### Public Functions

#### `createChallenge(string title, uint256 deadline, uint256 stakeAmount)`
Creates a new challenge. Anyone can create a challenge.

#### `placeBet(uint256 challengeId, bool side, uint256 amount)`
Place a bet on a challenge. `side = true` for YES, `side = false` for NO.
- Each address can only bet once per challenge
- Must bet before the deadline

#### `claimWinnings(uint256 challengeId)`
Claim winnings after a challenge is resolved. Only winners can claim.

#### `cancelChallenge(uint256 challengeId)`
Cancel a challenge (creator or admin only, before deadline). All bets are refunded.

### Admin Functions

#### `resolveChallenge(uint256 challengeId, bool resolution)`
Resolve a challenge after the deadline.
- `resolution = true` means YES wins
- `resolution = false` means NO wins
- Calculates and collects 5% fee

#### `withdrawFees()`
Withdraw all collected fees to admin address.

#### `setAdmin(address newAdmin)`
Change the admin address (owner only).

### View Functions

#### `getChallenge(uint256 challengeId)`
Get challenge details.

#### `getChallengeBets(uint256 challengeId)`
Get all bets for a challenge.

#### `getBet(uint256 challengeId, address bettor)`
Get a specific bet.

#### `getTotalChallenges()`
Get total number of challenges created.

## Deployment

### Prerequisites

1. USDC token address on Base
2. Admin address (who can resolve challenges)
3. Owner address (contract deployer)

### Deployment Steps

1. Install dependencies:
```bash
npm install @openzeppelin/contracts
```

2. Compile the contract:
```bash
npx hardhat compile
# or
forge build
```

3. Deploy with:
   - USDC token address
   - Admin address

### Base Network USDC Address

- Base Mainnet: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`
- Base Sepolia (Testnet): `0x036CbD53842c5426634e7929541eC2318f3dCF7e`

## Security Features

- **ReentrancyGuard**: Prevents reentrancy attacks
- **SafeERC20**: Safe token transfers
- **Access Control**: Admin and owner roles
- **Input Validation**: All inputs are validated
- **Deadline Enforcement**: Bets can only be placed before deadline

## Fee Structure

- Platform fee: 5% of total pool
- Fee is deducted from the total pool before payouts
- Winners receive proportional share of remaining pool (95%)

## Example Flow

1. User creates challenge: "Bench 225 lbs" with 50 USDC stake
2. Users place bets (YES or NO) with their chosen amounts
3. After deadline, admin resolves challenge (YES wins)
4. Winners claim their proportional share of the pool (minus 5% fee)
5. Admin withdraws collected fees

## Testing

The contract should be thoroughly tested before deployment. Consider testing:
- Challenge creation
- Bet placement
- Challenge resolution
- Winner payouts
- Fee collection
- Cancellation and refunds
- Edge cases (empty pools, single bettor, etc.)

