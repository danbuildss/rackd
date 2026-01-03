// ============================================
// RACKD - API Client
// ============================================
// Centralized API client for all backend requests
// Backend team: Just update the endpoint URLs and response types

import { API } from './constants';
import { secureStorage } from './security';
import type { 
  ApiResponse, 
  Challenge, 
  User, 
  Bet, 
  Transaction, 
  LeaderboardEntry,
  Notification 
} from './types';

// ============================================
// Base Fetch Wrapper
// ============================================

interface FetchOptions extends RequestInit {
  params?: Record<string, string>;
}

async function fetchApi<T>(
  endpoint: string, 
  options: FetchOptions = {}
): Promise<ApiResponse<T>> {
  const { params, ...fetchOptions } = options;
  
  // Build URL with query params
  let url = `${API.baseUrl}${endpoint}`;
  if (params) {
    const searchParams = new URLSearchParams(params);
    url += `?${searchParams.toString()}`;
  }

  // Get auth token if available
  const token = secureStorage.getToken();

  try {
    const response = await fetch(url, {
      ...fetchOptions,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...fetchOptions.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        error: {
          code: data.code || 'UNKNOWN_ERROR',
          message: data.message || 'Something went wrong',
        },
      };
    }

    return { success: true, data };
  } catch (error) {
    return {
      success: false,
      error: {
        code: 'NETWORK_ERROR',
        message: error instanceof Error ? error.message : 'Network request failed',
      },
    };
  }
}

// ============================================
// CHALLENGES API
// ============================================

export const challengesApi = {
  /**
   * Get all challenges with optional filters
   */
  getAll: (filters?: {
    category?: string;
    status?: string;
    sort?: 'popular' | 'recent' | 'ending';
    limit?: number;
    offset?: number;
  }) => fetchApi<Challenge[]>(API.endpoints.challenges, {
    params: filters as Record<string, string>,
  }),

  /**
   * Get a single challenge by ID
   */
  getById: (id: string) => 
    fetchApi<Challenge>(`${API.endpoints.challenges}/${id}`),

  /**
   * Create a new challenge
   */
  create: (challenge: Partial<Challenge>) =>
    fetchApi<Challenge>(API.endpoints.challenges, {
      method: 'POST',
      body: JSON.stringify(challenge),
    }),

  /**
   * Join a challenge
   */
  join: (challengeId: string) =>
    fetchApi<{ success: boolean }>(`${API.endpoints.challenges}/${challengeId}/join`, {
      method: 'POST',
    }),

  /**
   * Submit proof for a challenge
   */
  submitProof: (challengeId: string, proof: { type: string; data: string }) =>
    fetchApi<{ verified: boolean }>(`${API.endpoints.challenges}/${challengeId}/proof`, {
      method: 'POST',
      body: JSON.stringify(proof),
    }),

  /**
   * Get trending challenges
   */
  getTrending: (limit = 10) =>
    fetchApi<Challenge[]>(`${API.endpoints.challenges}/trending`, {
      params: { limit: limit.toString() },
    }),
};

// ============================================
// USERS API
// ============================================

export const usersApi = {
  /**
   * Get current user profile
   */
  getMe: () => fetchApi<User>(`${API.endpoints.users}/me`),

  /**
   * Get user by ID
   */
  getById: (id: string) => 
    fetchApi<User>(`${API.endpoints.users}/${id}`),

  /**
   * Update user profile
   */
  update: (data: Partial<User>) =>
    fetchApi<User>(`${API.endpoints.users}/me`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  /**
   * Get user's active challenges
   */
  getChallenges: (userId: string, status?: 'active' | 'completed' | 'pending') =>
    fetchApi<Challenge[]>(`${API.endpoints.users}/${userId}/challenges`, {
      params: status ? { status } : undefined,
    }),

  /**
   * Get user's bet history
   */
  getBets: (userId: string) =>
    fetchApi<Bet[]>(`${API.endpoints.users}/${userId}/bets`),
};

// ============================================
// BETS API
// ============================================

export const betsApi = {
  /**
   * Place a bet on a challenge
   */
  place: (bet: {
    challengeId: string;
    amount: number;
    prediction: 'yes' | 'no';
  }) => fetchApi<Bet>(API.endpoints.bets, {
    method: 'POST',
    body: JSON.stringify(bet),
  }),

  /**
   * Get bet by ID
   */
  getById: (id: string) => 
    fetchApi<Bet>(`${API.endpoints.bets}/${id}`),

  /**
   * Cancel a pending bet
   */
  cancel: (id: string) =>
    fetchApi<{ success: boolean }>(`${API.endpoints.bets}/${id}`, {
      method: 'DELETE',
    }),
};

// ============================================
// TRANSACTIONS API
// ============================================

export const transactionsApi = {
  /**
   * Get user's transaction history
   */
  getAll: (filters?: { type?: string; limit?: number }) =>
    fetchApi<Transaction[]>(API.endpoints.transactions, {
      params: filters as Record<string, string>,
    }),

  /**
   * Deposit funds
   */
  deposit: (amount: number, currency: string) =>
    fetchApi<Transaction>(`${API.endpoints.transactions}/deposit`, {
      method: 'POST',
      body: JSON.stringify({ amount, currency }),
    }),

  /**
   * Withdraw funds
   */
  withdraw: (amount: number, currency: string, walletAddress: string) =>
    fetchApi<Transaction>(`${API.endpoints.transactions}/withdraw`, {
      method: 'POST',
      body: JSON.stringify({ amount, currency, walletAddress }),
    }),

  /**
   * Get balance
   */
  getBalance: () =>
    fetchApi<{ balance: number; currency: string }>(`${API.endpoints.transactions}/balance`),
};

// ============================================
// LEADERBOARD API
// ============================================

export const leaderboardApi = {
  /**
   * Get global leaderboard
   */
  getGlobal: (period: 'daily' | 'weekly' | 'monthly' | 'all-time' = 'weekly', limit = 100) =>
    fetchApi<LeaderboardEntry[]>(API.endpoints.leaderboard, {
      params: { period, limit: limit.toString() },
    }),

  /**
   * Get user's rank
   */
  getMyRank: () =>
    fetchApi<LeaderboardEntry>(`${API.endpoints.leaderboard}/me`),
};

// ============================================
// NOTIFICATIONS API
// ============================================

export const notificationsApi = {
  /**
   * Get all notifications
   */
  getAll: () => fetchApi<Notification[]>('/notifications'),

  /**
   * Mark notification as read
   */
  markRead: (id: string) =>
    fetchApi<{ success: boolean }>(`/notifications/${id}/read`, {
      method: 'POST',
    }),

  /**
   * Mark all as read
   */
  markAllRead: () =>
    fetchApi<{ success: boolean }>('/notifications/read-all', {
      method: 'POST',
    }),
};

// ============================================
// AUTH API
// ============================================

export const authApi = {
  /**
   * Connect wallet and get auth token
   */
  connectWallet: (walletAddress: string, signature: string) =>
    fetchApi<{ token: string; user: User }>('/auth/wallet', {
      method: 'POST',
      body: JSON.stringify({ walletAddress, signature }),
    }),

  /**
   * Verify token is still valid
   */
  verifyToken: () => fetchApi<{ valid: boolean }>('/auth/verify'),

  /**
   * Logout
   */
  logout: () => {
    secureStorage.removeToken();
    return Promise.resolve({ success: true, data: undefined });
  },
};

// ============================================
// UNIFIED API EXPORT
// ============================================

export const api = {
  challenges: challengesApi,
  users: usersApi,
  bets: betsApi,
  transactions: transactionsApi,
  leaderboard: leaderboardApi,
  notifications: notificationsApi,
  auth: authApi,
};

export default api;
