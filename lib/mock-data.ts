import { Challenge } from "./types";

export const mockChallenges: Challenge[] = [
  {
    id: 1,
    title: "Bench 225 lbs",
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    stakeAmount: 50,
    creator: {
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
      name: "John",
    },
    yesBets: 120,
    noBets: 80,
    totalStaked: 200,
  },
  {
    id: 2,
    title: "Run 5K under 20 minutes",
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
    stakeAmount: 100,
    creator: {
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
      name: "Sarah",
    },
    yesBets: 250,
    noBets: 150,
    totalStaked: 400,
  },
  {
    id: 3,
    title: "Deadlift 315 lbs",
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000), // 10 days from now
    stakeAmount: 75,
    creator: {
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike",
      name: "Mike",
    },
    yesBets: 180,
    noBets: 120,
    totalStaked: 300,
  },
];

