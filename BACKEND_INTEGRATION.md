# Backend Integration Guide

> For the backend team connecting to the RACKD frontend

## 🔗 Quick Start

The frontend is already configured to work with your API. Just set the environment variable:

```env
NEXT_PUBLIC_API_URL=https://your-api-url.com
NEXT_PUBLIC_USE_MOCK=false
```

## 📡 API Client Location

All API calls are centralized in:
```
lib/api.ts        # API client with all endpoints
lib/queries.ts    # React hooks for data fetching
lib/types.ts      # TypeScript interfaces (your contract)
```

---

## 🎯 Required Endpoints

### Authentication
| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/auth/wallet` | `{ walletAddress, signature }` | `{ token, user }` |
| GET | `/auth/verify` | - | `{ valid: boolean }` |

### Challenges
| Method | Endpoint | Query Params | Response |
|--------|----------|--------------|----------|
| GET | `/challenges` | `?category&status&sort&limit&offset` | `Challenge[]` |
| GET | `/challenges/:id` | - | `Challenge` |
| POST | `/challenges` | `Challenge` body | `Challenge` |
| POST | `/challenges/:id/join` | - | `{ success }` |
| POST | `/challenges/:id/proof` | `{ type, data }` | `{ verified }` |
| GET | `/challenges/trending` | `?limit` | `Challenge[]` |

### Users
| Method | Endpoint | Response |
|--------|----------|----------|
| GET | `/users/me` | `User` |
| GET | `/users/:id` | `User` |
| PATCH | `/users/me` | `User` |
| GET | `/users/:id/challenges` | `Challenge[]` |
| GET | `/users/:id/bets` | `Bet[]` |

### Bets
| Method | Endpoint | Body | Response |
|--------|----------|------|----------|
| POST | `/bets` | `{ challengeId, amount, prediction }` | `Bet` |
| GET | `/bets/:id` | - | `Bet` |
| DELETE | `/bets/:id` | - | `{ success }` |

### Transactions
| Method | Endpoint | Response |
|--------|----------|----------|
| GET | `/transactions` | `Transaction[]` |
| GET | `/transactions/balance` | `{ balance, currency }` |
| POST | `/transactions/deposit` | `Transaction` |
| POST | `/transactions/withdraw` | `Transaction` |

### Leaderboard
| Method | Endpoint | Query Params | Response |
|--------|----------|--------------|----------|
| GET | `/leaderboard` | `?period&limit` | `LeaderboardEntry[]` |
| GET | `/leaderboard/me` | - | `LeaderboardEntry` |

### Notifications
| Method | Endpoint | Response |
|--------|----------|----------|
| GET | `/notifications` | `Notification[]` |
| POST | `/notifications/:id/read` | `{ success }` |
| POST | `/notifications/read-all` | `{ success }` |

---

## 📋 Type Contracts

### User
```typescript
interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  walletAddress: string;
  stats: {
    totalBets: number;
    wins: number;
    losses: number;
    winRate: number;
    totalEarnings: number;
    currentStreak: number;
  };
  createdAt: Date;
}
```

### Challenge
```typescript
interface Challenge {
  id: string;
  title: string;
  description: string;
  category: 'strength' | 'cardio' | 'endurance' | 'flexibility' | 'nutrition' | 'lifestyle';
  type: '1v1' | 'group' | 'solo' | 'tournament';
  creator: User;
  participants: Participant[];
  stake: number;
  pool: number;
  deadline: Date;
  status: 'pending' | 'active' | 'completed' | 'cancelled' | 'disputed';
  proofType: 'photo' | 'video' | 'strava' | 'apple-health' | 'manual';
  createdAt: Date;
}
```

### Bet
```typescript
interface Bet {
  id: string;
  challengeId: string;
  user: User;
  amount: number;
  prediction: 'yes' | 'no';
  odds: number;
  potentialPayout: number;
  status: 'pending' | 'won' | 'lost' | 'refunded';
  createdAt: Date;
}
```

### Transaction
```typescript
interface Transaction {
  id: string;
  type: 'deposit' | 'withdrawal' | 'bet' | 'payout' | 'refund';
  amount: number;
  currency: 'USD' | 'ETH' | 'USDC';
  status: 'pending' | 'confirmed' | 'failed';
  txHash?: string;
  createdAt: Date;
}
```

### LeaderboardEntry
```typescript
interface LeaderboardEntry {
  rank: number;
  user: User;
  points: number;
  change: number; // position change from previous period
}
```

---

## 🔐 Authentication

The frontend sends a Bearer token in the `Authorization` header:
```
Authorization: Bearer <jwt-token>
```

Token is stored in `localStorage` under key: `rackd-auth-token`

Expected auth flow:
1. Frontend calls `/auth/wallet` with wallet address + signature
2. Backend verifies signature, returns JWT + user
3. Frontend stores token, includes in all subsequent requests

---

## 📦 Response Format

All endpoints should return:
```typescript
// Success
{
  "success": true,
  "data": { ... }
}

// Error
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
```

---

## 🧪 Testing Integration

1. Set environment:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   NEXT_PUBLIC_USE_MOCK=false
   ```

2. Run frontend:
   ```bash
   npm run dev
   ```

3. Check Network tab for API calls

---

## 📞 Frontend Contact Points

When ready to integrate:
1. Update `lib/constants.ts` with final API URL
2. Set `NEXT_PUBLIC_USE_MOCK=false` in production
3. All API calls will automatically hit your endpoints

The frontend hooks (`lib/queries.ts`) handle:
- Loading states
- Error handling
- Caching
- Automatic retries

---

## 🚀 Go Live Checklist

- [ ] All endpoints returning correct types
- [ ] Authentication working with wallet signature
- [ ] Error responses match expected format
- [ ] CORS configured for frontend domain
- [ ] Rate limiting configured
- [ ] WebSocket for real-time updates (optional)
