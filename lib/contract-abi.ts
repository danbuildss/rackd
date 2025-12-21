// Rackd Contract ABI
// This will be generated after compiling the contract
// For now, this is a placeholder that matches the contract interface

export const RACKD_ABI = [
  // Read functions
  "function challengeCounter() public view returns (uint256)",
  "function totalFeesCollected() public view returns (uint256)",
  "function usdcToken() public view returns (address)",
  "function admin() public view returns (address)",
  "function challenges(uint256) public view returns (uint256 id, string title, address creator, uint256 deadline, uint256 stakeAmount, uint256 totalYesBets, uint256 totalNoBets, uint8 status, uint8 resolution)",
  "function getChallenge(uint256 challengeId) external view returns (tuple(uint256 id, string title, address creator, uint256 deadline, uint256 stakeAmount, uint256 totalYesBets, uint256 totalNoBets, uint8 status, uint8 resolution))",
  "function getChallengeBets(uint256 challengeId) external view returns (tuple(address bettor, uint256 amount, bool side, bool claimed)[])",
  "function getBet(uint256 challengeId, address bettor) external view returns (tuple(address bettor, uint256 amount, bool side, bool claimed))",
  "function getTotalChallenges() external view returns (uint256)",
  "function hasBet(uint256, address) public view returns (bool)",

  // Write functions
  "function createChallenge(string memory title, uint256 deadline, uint256 stakeAmount) external",
  "function placeBet(uint256 challengeId, bool side, uint256 amount) external",
  "function resolveChallenge(uint256 challengeId, bool resolution) external",
  "function claimWinnings(uint256 challengeId) external",
  "function cancelChallenge(uint256 challengeId) external",
  "function withdrawFees() external",
  "function setAdmin(address newAdmin) external",

  // Events
  "event ChallengeCreated(uint256 indexed challengeId, address indexed creator, string title, uint256 deadline, uint256 stakeAmount)",
  "event BetPlaced(uint256 indexed challengeId, address indexed bettor, bool side, uint256 amount)",
  "event ChallengeResolved(uint256 indexed challengeId, uint8 resolution, uint256 totalPayout, uint256 feeAmount)",
  "event BetClaimed(uint256 indexed challengeId, address indexed bettor, uint256 amount)",
  "event AdminChanged(address indexed oldAdmin, address indexed newAdmin)",
  "event FeesWithdrawn(address indexed admin, uint256 amount)",
] as const;

// Contract addresses
export const CONTRACT_ADDRESSES = {
  base: "0x2c1229EfFA60545F049d904E2534F46dD72840f6", // Deployed contract
  baseSepolia: "0x2c1229EfFA60545F049d904E2534F46dD72840f6", // Same address
} as const;

// Rackd contract address
export const RACKD_CONTRACT_ADDRESS = "0x2c1229EfFA60545F049d904E2534F46dD72840f6" as const;

// USDC addresses on Base
export const USDC_ADDRESSES = {
  base: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
  baseSepolia: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
} as const;

