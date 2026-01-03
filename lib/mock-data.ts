// ============================================
// RACKD - Mock Data for Development
// ============================================
// This file contains mock data for development/testing
// Replace with API calls in production

import type { Challenge, User, LeaderboardEntry, Notification, Transaction } from './types';

// Mock Users
export const MOCK_USERS: User[] = [
  {
    id: '1',
    username: 'fitking99',
    displayName: 'FitKing99',
    avatar: 'https://i.pravatar.cc/150?img=1',
    walletAddress: '0x1234...5678',
    stats: { totalBets: 47, wins: 32, losses: 15, winRate: 68, totalEarnings: 2450, currentStreak: 5 },
    createdAt: new Date('2025-06-15'),
  },
  {
    id: '2',
    username: 'gym_beast',
    displayName: 'GymBeast',
    avatar: 'https://i.pravatar.cc/150?img=2',
    walletAddress: '0x2345...6789',
    stats: { totalBets: 89, wins: 61, losses: 28, winRate: 69, totalEarnings: 5200, currentStreak: 8 },
    createdAt: new Date('2025-03-20'),
  },
  {
    id: '3',
    username: 'cardio_queen',
    displayName: 'CardioQueen',
    avatar: 'https://i.pravatar.cc/150?img=3',
    walletAddress: '0x3456...7890',
    stats: { totalBets: 156, wins: 112, losses: 44, winRate: 72, totalEarnings: 12800, currentStreak: 12 },
    createdAt: new Date('2025-01-10'),
  },
];

// Mock Active Battles
export const MOCK_BATTLES = [
  {
    id: 'battle-1',
    opponent: 'FitKing99',
    challenge: '10K Steps',
    timeLeft: '2h 15m',
    pot: 200,
    progress: 75,
    progressColor: 'text-primary',
    isLive: true,
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: 'battle-2',
    opponent: 'GymBeast',
    challenge: '100 Pushups',
    timeLeft: '5h 30m',
    pot: 150,
    progress: 45,
    progressColor: 'text-yellow-500',
    isLive: false,
    avatar: 'https://i.pravatar.cc/150?img=2',
  },
  {
    id: 'battle-3',
    opponent: 'CardioQueen',
    challenge: '5K Run',
    timeLeft: '1d 2h',
    pot: 500,
    progress: 20,
    progressColor: 'text-red-500',
    isLive: false,
    avatar: 'https://i.pravatar.cc/150?img=3',
  },
];

// Mock Trending Challenges
export const MOCK_TRENDING = [
  {
    id: 'trend-1',
    category: 'STRENGTH',
    title: '1000 LB Club Challenge',
    participants: 2847,
    buyIn: 50,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400',
  },
  {
    id: 'trend-2',
    category: 'CARDIO',
    title: 'Marathon Training Sprint',
    participants: 1523,
    buyIn: 25,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
  },
  {
    id: 'trend-3',
    category: 'ENDURANCE',
    title: '30-Day Plank Challenge',
    participants: 4102,
    buyIn: 10,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
  },
];

// Mock Leaderboard
export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, user: MOCK_USERS[2], points: 12800, change: 2 },
  { rank: 2, user: MOCK_USERS[1], points: 5200, change: -1 },
  { rank: 3, user: MOCK_USERS[0], points: 2450, change: 0 },
];

// Mock Notifications
export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    type: 'challenge_invite',
    title: 'New Challenge Invite',
    message: 'FitKing99 challenged you to 10K Steps',
    read: false,
    actionUrl: '/challenge/battle-1',
    createdAt: new Date(),
  },
  {
    id: 'notif-2',
    type: 'payout',
    title: 'Payout Received!',
    message: 'You won $350 from "100 Pushups" challenge',
    read: true,
    createdAt: new Date(Date.now() - 86400000),
  },
];

// Mock Transactions
export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    type: 'payout',
    amount: 350,
    currency: 'USD',
    status: 'confirmed',
    txHash: '0xabc123...',
    createdAt: new Date(),
  },
  {
    id: 'tx-2',
    type: 'bet',
    amount: -100,
    currency: 'USD',
    status: 'confirmed',
    createdAt: new Date(Date.now() - 3600000),
  },
];

// Quick Stats for Home
export const MOCK_QUICK_STATS = {
  balance: 1420.69,
  activeBets: 3,
  pendingPayouts: 450,
  weeklyChange: 12.5,
};
