// ============================================
// RACKD - Security Utilities
// ============================================
// Input validation and sanitization helpers

/**
 * Sanitize user input to prevent XSS
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate wallet address format (Ethereum)
 */
export function isValidWalletAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
}

/**
 * Validate bet amount
 */
export function isValidBetAmount(amount: number, min = 1, max = 10000): boolean {
  return typeof amount === 'number' && 
         !isNaN(amount) && 
         amount >= min && 
         amount <= max;
}

/**
 * Validate username (alphanumeric, underscores, 3-20 chars)
 */
export function isValidUsername(username: string): boolean {
  return /^[a-zA-Z0-9_]{3,20}$/.test(username);
}

/**
 * Truncate wallet address for display
 */
export function truncateAddress(address: string, start = 6, end = 4): string {
  if (!address || address.length < start + end) return address;
  return `${address.slice(0, start)}...${address.slice(-end)}`;
}

/**
 * Secure token storage with HttpOnly cookie fallback info
 * Note: For maximum security, tokens should be stored in HttpOnly cookies
 * set by the backend. This localStorage approach is a client-side fallback.
 */
export const secureStorage = {
  setToken: (token: string) => {
    if (typeof window === 'undefined') return;
    // In production, prefer HttpOnly cookies set by backend
    // This is a fallback for development/MVP
    try {
      localStorage.setItem('rackd-auth-token', token);
    } catch (e) {
      console.warn('Failed to store token');
    }
  },
  
  getToken: (): string | null => {
    if (typeof window === 'undefined') return null;
    try {
      return localStorage.getItem('rackd-auth-token');
    } catch (e) {
      return null;
    }
  },
  
  removeToken: () => {
    if (typeof window === 'undefined') return;
    try {
      localStorage.removeItem('rackd-auth-token');
    } catch (e) {
      // Silent fail
    }
  },
};

/**
 * Rate limiting helper for client-side actions
 */
export function createRateLimiter(maxRequests: number, windowMs: number) {
  const requests: number[] = [];
  
  return {
    canMakeRequest: (): boolean => {
      const now = Date.now();
      // Remove old requests outside the window
      while (requests.length > 0 && requests[0] < now - windowMs) {
        requests.shift();
      }
      
      if (requests.length >= maxRequests) {
        return false;
      }
      
      requests.push(now);
      return true;
    },
    
    getRemainingRequests: (): number => {
      const now = Date.now();
      const validRequests = requests.filter(r => r >= now - windowMs);
      return Math.max(0, maxRequests - validRequests.length);
    },
  };
}

/**
 * Validate challenge data before submission
 */
export function validateChallengeData(data: {
  title?: string;
  description?: string;
  stake?: number;
}): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!data.title || data.title.length < 3) {
    errors.push('Title must be at least 3 characters');
  }
  if (data.title && data.title.length > 100) {
    errors.push('Title must be less than 100 characters');
  }
  if (data.description && data.description.length > 500) {
    errors.push('Description must be less than 500 characters');
  }
  if (data.stake !== undefined && !isValidBetAmount(data.stake)) {
    errors.push('Stake must be between $1 and $10,000');
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}
