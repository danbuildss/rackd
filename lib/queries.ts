// ============================================
// RACKD - React Query Hooks
// ============================================
// Data fetching hooks with caching and state management
// Uses mock data in development, real API in production

'use client';

import { useState, useEffect, useCallback } from 'react';
import { api } from './api';
import { 
  MOCK_BATTLES, 
  MOCK_TRENDING, 
  MOCK_LEADERBOARD, 
  MOCK_NOTIFICATIONS,
  MOCK_QUICK_STATS 
} from './mock-data';
import type { Challenge, User, Bet, LeaderboardEntry, Notification } from './types';

// Flag to switch between mock and real API
const USE_MOCK_DATA = process.env.NEXT_PUBLIC_USE_MOCK !== 'false';

// ============================================
// Generic Fetch Hook
// ============================================

interface UseQueryResult<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

function useQuery<T>(
  fetcher: () => Promise<{ success: boolean; data?: T; error?: { message: string } }>,
  mockData: T,
  deps: unknown[] = []
): UseQueryResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    if (USE_MOCK_DATA) {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 300));
      setData(mockData);
      setIsLoading(false);
      return;
    }

    const result = await fetcher();
    if (result.success && result.data) {
      setData(result.data);
    } else {
      setError(result.error?.message || 'Failed to fetch data');
    }
    setIsLoading(false);
  }, [fetcher, mockData]);

  useEffect(() => {
    fetch();
  }, deps);

  return { data, isLoading, error, refetch: fetch };
}

// ============================================
// CHALLENGE HOOKS
// ============================================

/**
 * Fetch all challenges with optional filters
 */
export function useChallenges(filters?: {
  category?: string;
  status?: string;
  sort?: 'popular' | 'recent' | 'ending';
}) {
  return useQuery<Challenge[]>(
    () => api.challenges.getAll(filters),
    MOCK_TRENDING as unknown as Challenge[],
    [filters?.category, filters?.status, filters?.sort]
  );
}

/**
 * Fetch a single challenge by ID
 */
export function useChallenge(id: string) {
  return useQuery<Challenge>(
    () => api.challenges.getById(id),
    MOCK_TRENDING[0] as unknown as Challenge,
    [id]
  );
}

/**
 * Fetch trending challenges
 */
export function useTrendingChallenges(limit = 10) {
  return useQuery(
    () => api.challenges.getTrending(limit),
    MOCK_TRENDING,
    [limit]
  );
}

/**
 * Fetch user's active battles
 */
export function useActiveBattles() {
  return useQuery(
    () => api.users.getChallenges('me', 'active'),
    MOCK_BATTLES,
    []
  );
}

// ============================================
// USER HOOKS
// ============================================

/**
 * Fetch current user profile
 */
export function useCurrentUser() {
  return useQuery<User>(
    () => api.users.getMe(),
    {
      id: 'current',
      username: 'you',
      displayName: '@you',
      avatar: 'https://i.pravatar.cc/150?img=10',
      walletAddress: '0x3f7a...8a2',
      stats: { totalBets: 12, wins: 8, losses: 4, winRate: 67, totalEarnings: 1420, currentStreak: 3 },
      createdAt: new Date(),
    },
    []
  );
}

/**
 * Fetch user's balance
 */
export function useBalance() {
  const [balance, setBalance] = useState(MOCK_QUICK_STATS.balance);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchBalance = async () => {
      if (USE_MOCK_DATA) {
        await new Promise(resolve => setTimeout(resolve, 200));
        setBalance(MOCK_QUICK_STATS.balance);
      } else {
        const result = await api.transactions.getBalance();
        if (result.success && result.data) {
          setBalance(result.data.balance);
        }
      }
      setIsLoading(false);
    };
    fetchBalance();
  }, []);

  return { balance, isLoading };
}

// ============================================
// LEADERBOARD HOOKS
// ============================================

/**
 * Fetch leaderboard
 */
export function useLeaderboard(period: 'daily' | 'weekly' | 'monthly' | 'all-time' = 'weekly') {
  return useQuery<LeaderboardEntry[]>(
    () => api.leaderboard.getGlobal(period),
    MOCK_LEADERBOARD,
    [period]
  );
}

// ============================================
// NOTIFICATION HOOKS
// ============================================

/**
 * Fetch notifications
 */
export function useNotifications() {
  return useQuery<Notification[]>(
    () => api.notifications.getAll(),
    MOCK_NOTIFICATIONS,
    []
  );
}

// ============================================
// MUTATION HOOKS
// ============================================

interface UseMutationResult<TData, TVariables> {
  mutate: (variables: TVariables) => Promise<TData | null>;
  isLoading: boolean;
  error: string | null;
  data: TData | null;
}

/**
 * Place a bet mutation
 */
export function usePlaceBet(): UseMutationResult<Bet, { challengeId: string; amount: number; prediction: 'yes' | 'no' }> {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<Bet | null>(null);

  const mutate = async (variables: { challengeId: string; amount: number; prediction: 'yes' | 'no' }) => {
    setIsLoading(true);
    setError(null);

    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockBet: Bet = {
        id: `bet-${Date.now()}`,
        challengeId: variables.challengeId,
        user: {} as User,
        amount: variables.amount,
        prediction: variables.prediction,
        odds: 1.85,
        potentialPayout: variables.amount * 1.85,
        status: 'pending',
        createdAt: new Date(),
      };
      setData(mockBet);
      setIsLoading(false);
      return mockBet;
    }

    const result = await api.bets.place(variables);
    if (result.success && result.data) {
      setData(result.data);
      setIsLoading(false);
      return result.data;
    } else {
      setError(result.error?.message || 'Failed to place bet');
      setIsLoading(false);
      return null;
    }
  };

  return { mutate, isLoading, error, data };
}

/**
 * Join challenge mutation
 */
export function useJoinChallenge() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (challengeId: string) => {
    setIsLoading(true);
    setError(null);

    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setIsLoading(false);
      return true;
    }

    const result = await api.challenges.join(challengeId);
    if (result.success) {
      setIsLoading(false);
      return true;
    } else {
      setError(result.error?.message || 'Failed to join challenge');
      setIsLoading(false);
      return false;
    }
  };

  return { mutate, isLoading, error };
}

/**
 * Submit proof mutation
 */
export function useSubmitProof() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (challengeId: string, proof: { type: string; data: string }) => {
    setIsLoading(true);
    setError(null);

    if (USE_MOCK_DATA) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsLoading(false);
      return { verified: true };
    }

    const result = await api.challenges.submitProof(challengeId, proof);
    if (result.success && result.data) {
      setIsLoading(false);
      return result.data;
    } else {
      setError(result.error?.message || 'Failed to submit proof');
      setIsLoading(false);
      return null;
    }
  };

  return { mutate, isLoading, error };
}
