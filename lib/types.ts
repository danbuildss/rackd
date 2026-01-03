// ============================================
// RACKD - Type Definitions
// ============================================

// User Types
export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  walletAddress: string;
  stats: UserStats;
  createdAt: Date;
}

export interface UserStats {
  totalBets: number;
  wins: number;
  losses: number;
  winRate: number;
  totalEarnings: number;
  currentStreak: number;
}

// Challenge Types
export interface Challenge {
  id: string;
  title: string;
  description: string;
  category: ChallengeCategory;
  type: ChallengeType;
  creator: User;
  participants: Participant[];
  stake: number;
  pool: number;
  deadline: Date;
  status: ChallengeStatus;
  proofType: ProofType;
  createdAt: Date;
}

export type ChallengeCategory = 
  | 'strength'
  | 'cardio'
  | 'endurance'
  | 'flexibility'
  | 'nutrition'
  | 'lifestyle';

export type ChallengeType = 
  | '1v1'
  | 'group'
  | 'solo'
  | 'tournament';

export type ChallengeStatus = 
  | 'pending'
  | 'active'
  | 'completed'
  | 'cancelled'
  | 'disputed';

export type ProofType = 
  | 'photo'
  | 'video'
  | 'strava'
  | 'apple-health'
  | 'manual';

// Participant Types
export interface Participant {
  user: User;
  status: ParticipantStatus;
  progress: number;
  proofSubmitted: boolean;
  joinedAt: Date;
}

export type ParticipantStatus = 
  | 'pending'
  | 'accepted'
  | 'declined'
  | 'completed'
  | 'failed';

// Bet Types
export interface Bet {
  id: string;
  challengeId: string;
  user: User;
  amount: number;
  prediction: 'yes' | 'no';
  odds: number;
  potentialPayout: number;
  status: BetStatus;
  createdAt: Date;
}

export type BetStatus = 
  | 'pending'
  | 'won'
  | 'lost'
  | 'refunded';

// Transaction Types
export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  currency: Currency;
  status: TransactionStatus;
  txHash?: string;
  createdAt: Date;
}

export type TransactionType = 
  | 'deposit'
  | 'withdrawal'
  | 'bet'
  | 'payout'
  | 'refund';

export type TransactionStatus = 
  | 'pending'
  | 'confirmed'
  | 'failed';

export type Currency = 'USD' | 'ETH' | 'USDC';

// Notification Types
export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  actionUrl?: string;
  createdAt: Date;
}

export type NotificationType = 
  | 'challenge_invite'
  | 'challenge_update'
  | 'bet_result'
  | 'payout'
  | 'system';

// Leaderboard Types
export interface LeaderboardEntry {
  rank: number;
  user: User;
  points: number;
  change: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
}

export interface ApiError {
  code: string;
  message: string;
}

// Component Prop Types
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export interface SheetProps {
  isOpen: boolean;
  onClose: () => void;
}
