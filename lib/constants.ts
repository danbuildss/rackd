// ============================================
// RACKD - Constants & Configuration
// ============================================

// Color Palette
export const COLORS = {
  primary: '#ccff00',
  background: '#0a0d06',
  surface: '#1a1f10',
  card: '#2f3617',
  cardHover: '#3a4220',
  border: '#5f6b2e',
  textPrimary: '#ffffff',
  textSecondary: '#c1ce8d',
  textMuted: '#8a9a5c',
  success: '#22c55e',
  error: '#ef4444',
  warning: '#f59e0b',
  info: '#3b82f6',
} as const;

// Routes
export const ROUTES = {
  home: '/',
  explore: '/explore',
  activity: '/activity',
  leaderboard: '/leaderboard',
  profile: '/profile',
  settings: '/settings',
  challenge: (id: string) => `/challenge/${id}`,
  create: '/create',
  success: '/success',
} as const;

// Navigation Items
export const NAV_ITEMS = [
  { id: 'explore', label: 'Explore', icon: 'Compass' },
  { id: 'activity', label: 'Activity', icon: 'Activity' },
  { id: 'home', label: 'Home', icon: 'Home' },
  { id: 'leaderboard', label: 'Leaderboard', icon: 'Trophy' },
  { id: 'settings', label: 'Profile', icon: 'User' },
] as const;

// Challenge Categories
export const CHALLENGE_CATEGORIES = [
  { id: 'strength', label: 'Strength', emoji: '💪' },
  { id: 'cardio', label: 'Cardio', emoji: '🏃' },
  { id: 'endurance', label: 'Endurance', emoji: '⏱️' },
  { id: 'flexibility', label: 'Flexibility', emoji: '🧘' },
  { id: 'nutrition', label: 'Nutrition', emoji: '🥗' },
  { id: 'lifestyle', label: 'Lifestyle', emoji: '✨' },
] as const;

// Time Formats
export const TIME_FORMATS = {
  short: 'MMM d',
  medium: 'MMM d, yyyy',
  long: 'MMMM d, yyyy',
  withTime: 'MMM d, yyyy h:mm a',
} as const;

// Platform Fees
export const FEES = {
  platform: 0.02, // 2%
  network: 0.01, // $0.01 base network fee
  minBet: 1,
  maxBet: 10000,
} as const;

// Animation Durations (ms)
export const ANIMATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
  pageTransition: 400,
} as const;

// Breakpoints
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

// API Endpoints (for future backend integration)
export const API = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || 'https://api.rackd.io',
  endpoints: {
    challenges: '/challenges',
    users: '/users',
    bets: '/bets',
    transactions: '/transactions',
    leaderboard: '/leaderboard',
  },
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  theme: 'rackd-theme',
  currency: 'rackd-currency',
  onboarding: 'rackd-onboarding-complete',
  notifications: 'rackd-notifications-enabled',
} as const;

// Default Avatar
export const DEFAULT_AVATAR = '/avatars/default.png';

// Social Links
export const SOCIAL_LINKS = {
  twitter: 'https://twitter.com/rackdapp',
  discord: 'https://discord.gg/rackd',
  telegram: 'https://t.me/rackd',
} as const;

// App Metadata
export const APP_CONFIG = {
  name: 'RACKD',
  tagline: 'Stack Plates. Rack Cash.',
  description: 'The Strava for Degens. Social prediction market for fitness.',
  version: '1.0.2',
  build: '402',
} as const;
