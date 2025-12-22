"use client";

import { useState, useEffect } from "react";
import { useWriteContract, useWaitForTransactionReceipt, useReadContract, useAccount } from "wagmi";
import { parseUnits } from "viem";
import { RACKD_ABI, RACKD_CONTRACT_ADDRESS } from "@/lib/contract-abi";
import { USDC_ABI } from "@/lib/usdc-abi";
import { USDC_ADDRESSES } from "@/lib/contract-abi";

interface TransactionButtonProps {
  challengeId: number;
  side: "yes" | "no";
  amount: number; // Amount in USDC (e.g., 50 for 50 USDC)
  onSuccess?: () => void;
  disabled?: boolean;
}

export function TransactionButton({
  challengeId,
  side,
  amount,
  onSuccess,
  disabled,
}: TransactionButtonProps) {
  const { address } = useAccount();
  const [step, setStep] = useState<"approve" | "bet" | "complete">("approve");

  // Convert amount to USDC (6 decimals)
  const amountInWei = parseUnits(amount.toString(), 6);

  // Check USDC allowance
  const { data: allowance, refetch: refetchAllowance } = useReadContract({
    address: USDC_ADDRESSES.base,
    abi: USDC_ABI,
    functionName: "allowance",
    args: address ? [address, RACKD_CONTRACT_ADDRESS] : undefined,
    query: {
      enabled: !!address,
    },
  });

  // Approve USDC
  const {
    writeContract: approve,
    data: approveHash,
    isPending: isApproving,
    error: approveError,
  } = useWriteContract();

  const { isLoading: isWaitingForApproval, isSuccess: isApprovalSuccess } = useWaitForTransactionReceipt({
    hash: approveHash,
  });

  useEffect(() => {
    if (isApprovalSuccess) {
      setStep("bet");
      refetchAllowance();
    }
  }, [isApprovalSuccess, refetchAllowance]);

  // Place bet
  const {
    writeContract: placeBet,
    data: betHash,
    isPending: isBetting,
    error: betError,
  } = useWriteContract();

  const { isLoading: isWaitingForBet, isSuccess: isBetSuccess } = useWaitForTransactionReceipt({
    hash: betHash,
  });

  useEffect(() => {
    if (isBetSuccess) {
      setStep("complete");
      onSuccess?.();
    }
  }, [isBetSuccess, onSuccess]);

  // Ensure allowance is treated as BigInt for comparison
  // allowance from useReadContract returns bigint | undefined, so we need to handle it properly
  const needsApproval = allowance != null && typeof allowance === 'bigint' && allowance < amountInWei;
  const isProcessing = isApproving || isWaitingForApproval || isBetting || isWaitingForBet;

  const handleClick = async () => {
    if (!address) {
      alert("Please connect your wallet");
      return;
    }

    if (needsApproval && step === "approve") {
      // Approve USDC - approve a large amount to avoid repeated approvals
      const maxApproval = parseUnits("1000000", 6); // Approve 1M USDC
      approve({
        address: USDC_ADDRESSES.base,
        abi: USDC_ABI,
        functionName: "approve",
        args: [RACKD_CONTRACT_ADDRESS, maxApproval],
      });
    } else if (step === "bet" || (!needsApproval && step === "approve")) {
      // Place bet
      placeBet({
        address: RACKD_CONTRACT_ADDRESS,
        abi: RACKD_ABI,
        functionName: "placeBet",
        args: [BigInt(challengeId), side === "yes", amountInWei],
      });
    }
  };

  const getButtonText = () => {
    if (isProcessing) {
      if (isApproving || isWaitingForApproval) {
        return "Approving...";
      }
      if (isBetting || isWaitingForBet) {
        return "Placing Bet...";
      }
    }

    if (step === "complete") {
      return `✅ Bet ${side.toUpperCase()} Placed!`;
    }

    if (needsApproval && step === "approve") {
      return `Approve USDC`;
    }

    return `Bet ${side.toUpperCase()}`;
  };

  const error = approveError || betError;

  return (
    <div className="flex-1">
      <button
        onClick={handleClick}
        disabled={disabled || isProcessing || step === "complete" || !address}
        className="w-full bg-primary text-black font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {getButtonText()}
      </button>
      {error && (
        <p className="text-xs text-red-400 mt-1">
          {error.message || "Transaction failed"}
        </p>
      )}
    </div>
  );
}

