// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title Rackd
 * @notice A social betting platform for fitness challenges
 * @dev Holds funds in escrow, allows admin to resolve bets, takes 5% fee
 */
contract Rackd is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    // Constants
    uint256 public constant FEE_PERCENTAGE = 5; // 5% fee
    uint256 public constant FEE_DENOMINATOR = 100;

    // State variables
    IERC20 public immutable usdcToken;
    address public admin;
    uint256 public challengeCounter;
    uint256 public totalFeesCollected;

    // Enums
    enum ChallengeStatus {
        Active,
        Resolved,
        Cancelled
    }

    enum Resolution {
        Yes,
        No,
        None
    }

    // Structs
    struct Challenge {
        uint256 id;
        string title;
        address creator;
        uint256 deadline;
        uint256 stakeAmount;
        uint256 totalYesBets;
        uint256 totalNoBets;
        ChallengeStatus status;
        Resolution resolution;
    }

    struct Bet {
        address bettor;
        uint256 amount;
        bool side; // true = YES, false = NO
        bool claimed;
    }

    // Mappings
    mapping(uint256 => Challenge) public challenges;
    mapping(uint256 => Bet[]) public challengeBets; // challengeId => bets array
    mapping(uint256 => mapping(address => uint256)) public betIndices; // challengeId => bettor => bet index
    mapping(uint256 => mapping(address => bool)) public hasBet; // challengeId => bettor => has bet

    // Events
    event ChallengeCreated(
        uint256 indexed challengeId,
        address indexed creator,
        string title,
        uint256 deadline,
        uint256 stakeAmount
    );

    event BetPlaced(
        uint256 indexed challengeId,
        address indexed bettor,
        bool side,
        uint256 amount
    );

    event ChallengeResolved(
        uint256 indexed challengeId,
        Resolution resolution,
        uint256 totalPayout,
        uint256 feeAmount
    );

    event BetClaimed(
        uint256 indexed challengeId,
        address indexed bettor,
        uint256 amount
    );

    event AdminChanged(address indexed oldAdmin, address indexed newAdmin);
    event FeesWithdrawn(address indexed admin, uint256 amount);

    // Modifiers
    modifier onlyAdmin() {
        require(msg.sender == admin, "Rackd: caller is not admin");
        _;
    }

    modifier validChallenge(uint256 challengeId) {
        require(challenges[challengeId].id != 0, "Rackd: challenge does not exist");
        _;
    }

    /**
     * @notice Constructor
     * @param _usdcToken Address of USDC token contract
     * @param _admin Address of the admin who can resolve challenges
     */
    constructor(address _usdcToken, address _admin) Ownable(msg.sender) {
        require(_usdcToken != address(0), "Rackd: invalid USDC address");
        require(_admin != address(0), "Rackd: invalid admin address");
        
        usdcToken = IERC20(_usdcToken);
        admin = _admin;
    }

    /**
     * @notice Create a new challenge
     * @param title The challenge title/description
     * @param deadline Unix timestamp of the challenge deadline
     * @param stakeAmount The stake amount in USDC (with 6 decimals)
     */
    function createChallenge(
        string memory title,
        uint256 deadline,
        uint256 stakeAmount
    ) external {
        require(bytes(title).length > 0, "Rackd: title cannot be empty");
        require(deadline > block.timestamp, "Rackd: deadline must be in future");
        require(stakeAmount > 0, "Rackd: stake amount must be greater than 0");

        challengeCounter++;
        
        challenges[challengeCounter] = Challenge({
            id: challengeCounter,
            title: title,
            creator: msg.sender,
            deadline: deadline,
            stakeAmount: stakeAmount,
            totalYesBets: 0,
            totalNoBets: 0,
            status: ChallengeStatus.Active,
            resolution: Resolution.None
        });

        emit ChallengeCreated(
            challengeCounter,
            msg.sender,
            title,
            deadline,
            stakeAmount
        );
    }

    /**
     * @notice Place a bet on a challenge
     * @param challengeId The ID of the challenge
     * @param side true for YES, false for NO
     * @param amount The amount to bet in USDC (with 6 decimals)
     */
    function placeBet(
        uint256 challengeId,
        bool side,
        uint256 amount
    ) external validChallenge(challengeId) nonReentrant {
        Challenge storage challenge = challenges[challengeId];
        
        require(
            challenge.status == ChallengeStatus.Active,
            "Rackd: challenge not active"
        );
        require(
            block.timestamp < challenge.deadline,
            "Rackd: challenge deadline passed"
        );
        require(amount > 0, "Rackd: bet amount must be greater than 0");
        require(
            !hasBet[challengeId][msg.sender],
            "Rackd: already placed a bet on this challenge"
        );

        // Transfer USDC from bettor to contract
        usdcToken.safeTransferFrom(msg.sender, address(this), amount);

        // Create bet record
        Bet memory newBet = Bet({
            bettor: msg.sender,
            amount: amount,
            side: side,
            claimed: false
        });

        challengeBets[challengeId].push(newBet);
        betIndices[challengeId][msg.sender] = challengeBets[challengeId].length - 1;
        hasBet[challengeId][msg.sender] = true;

        // Update challenge totals
        if (side) {
            challenge.totalYesBets += amount;
        } else {
            challenge.totalNoBets += amount;
        }

        emit BetPlaced(challengeId, msg.sender, side, amount);
    }

    /**
     * @notice Resolve a challenge (admin only)
     * @param challengeId The ID of the challenge to resolve
     * @param resolution true for YES wins, false for NO wins
     */
    function resolveChallenge(
        uint256 challengeId,
        bool resolution
    ) external onlyAdmin validChallenge(challengeId) {
        Challenge storage challenge = challenges[challengeId];
        
        require(
            challenge.status == ChallengeStatus.Active,
            "Rackd: challenge already resolved or cancelled"
        );
        require(
            block.timestamp >= challenge.deadline,
            "Rackd: challenge deadline not reached"
        );

        challenge.status = ChallengeStatus.Resolved;
        challenge.resolution = resolution ? Resolution.Yes : Resolution.No;

        // Calculate total pool and fees
        uint256 totalPool = challenge.totalYesBets + challenge.totalNoBets;
        uint256 feeAmount = (totalPool * FEE_PERCENTAGE) / FEE_DENOMINATOR;
        totalFeesCollected += feeAmount;

        emit ChallengeResolved(
            challengeId,
            challenge.resolution,
            totalPool - feeAmount,
            feeAmount
        );
    }

    /**
     * @notice Claim winnings from a resolved challenge
     * @param challengeId The ID of the challenge
     */
    function claimWinnings(
        uint256 challengeId
    ) external validChallenge(challengeId) nonReentrant {
        Challenge storage challenge = challenges[challengeId];
        
        require(
            challenge.status == ChallengeStatus.Resolved,
            "Rackd: challenge not resolved"
        );
        require(
            hasBet[challengeId][msg.sender],
            "Rackd: no bet placed on this challenge"
        );

        uint256 betIndex = betIndices[challengeId][msg.sender];
        Bet storage bet = challengeBets[challengeId][betIndex];
        
        require(!bet.claimed, "Rackd: winnings already claimed");

        // Check if bettor is on winning side
        bool isWinner = (challenge.resolution == Resolution.Yes && bet.side) ||
                       (challenge.resolution == Resolution.No && !bet.side);

        require(isWinner, "Rackd: bet was on losing side");

        // Calculate payout
        uint256 totalPool = challenge.totalYesBets + challenge.totalNoBets;
        uint256 feeAmount = (totalPool * FEE_PERCENTAGE) / FEE_DENOMINATOR;
        uint256 payoutPool = totalPool - feeAmount;

        // Calculate bettor's share based on their bet proportion
        uint256 winningSideTotal = challenge.resolution == Resolution.Yes
            ? challenge.totalYesBets
            : challenge.totalNoBets;

        uint256 payout = (bet.amount * payoutPool) / winningSideTotal;

        bet.claimed = true;

        // Transfer winnings
        usdcToken.safeTransfer(msg.sender, payout);

        emit BetClaimed(challengeId, msg.sender, payout);
    }

    /**
     * @notice Cancel a challenge (only creator or admin, before deadline)
     * @param challengeId The ID of the challenge to cancel
     */
    function cancelChallenge(
        uint256 challengeId
    ) external validChallenge(challengeId) {
        Challenge storage challenge = challenges[challengeId];
        
        require(
            msg.sender == challenge.creator || msg.sender == admin,
            "Rackd: not authorized to cancel"
        );
        require(
            challenge.status == ChallengeStatus.Active,
            "Rackd: challenge not active"
        );
        require(
            block.timestamp < challenge.deadline,
            "Rackd: cannot cancel after deadline"
        );

        challenge.status = ChallengeStatus.Cancelled;

        // Refund all bets
        Bet[] storage bets = challengeBets[challengeId];
        for (uint256 i = 0; i < bets.length; i++) {
            if (!bets[i].claimed) {
                bets[i].claimed = true;
                usdcToken.safeTransfer(bets[i].bettor, bets[i].amount);
            }
        }
    }

    /**
     * @notice Withdraw collected fees (admin only)
     */
    function withdrawFees() external onlyAdmin {
        uint256 amount = totalFeesCollected;
        require(amount > 0, "Rackd: no fees to withdraw");
        
        totalFeesCollected = 0;
        usdcToken.safeTransfer(admin, amount);

        emit FeesWithdrawn(admin, amount);
    }

    /**
     * @notice Change the admin address (owner only)
     * @param newAdmin The new admin address
     */
    function setAdmin(address newAdmin) external onlyOwner {
        require(newAdmin != address(0), "Rackd: invalid admin address");
        
        address oldAdmin = admin;
        admin = newAdmin;

        emit AdminChanged(oldAdmin, newAdmin);
    }

    /**
     * @notice Get challenge details
     * @param challengeId The ID of the challenge
     * @return Challenge struct
     */
    function getChallenge(
        uint256 challengeId
    ) external view validChallenge(challengeId) returns (Challenge memory) {
        return challenges[challengeId];
    }

    /**
     * @notice Get all bets for a challenge
     * @param challengeId The ID of the challenge
     * @return Array of Bet structs
     */
    function getChallengeBets(
        uint256 challengeId
    ) external view validChallenge(challengeId) returns (Bet[] memory) {
        return challengeBets[challengeId];
    }

    /**
     * @notice Get a specific bet
     * @param challengeId The ID of the challenge
     * @param bettor The address of the bettor
     * @return Bet struct
     */
    function getBet(
        uint256 challengeId,
        address bettor
    ) external view validChallenge(challengeId) returns (Bet memory) {
        require(hasBet[challengeId][bettor], "Rackd: no bet found");
        uint256 betIndex = betIndices[challengeId][bettor];
        return challengeBets[challengeId][betIndex];
    }

    /**
     * @notice Get total number of challenges
     * @return Total challenge count
     */
    function getTotalChallenges() external view returns (uint256) {
        return challengeCounter;
    }
}

