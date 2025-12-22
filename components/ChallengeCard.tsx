"use client";

import { Challenge } from "@/lib/types";
import { format } from "date-fns";
import Image from "next/image";
import { TransactionButton } from "./TransactionButton";

interface ChallengeCardProps {
  challenge: Challenge;
  onBet: (challengeId: number, side: "yes" | "no") => void;
}

export function ChallengeCard({ challenge, onBet }: ChallengeCardProps) {
  const yesPercentage = challenge.totalStaked > 0 
    ? (challenge.yesBets / challenge.totalStaked) * 100 
    : 50;
  const noPercentage = challenge.totalStaked > 0 
    ? (challenge.noBets / challenge.totalStaked) * 100 
    : 50;

  return (
    <div className="bg-gray-900 rounded-xl p-4 mb-4 border border-gray-800">
      {/* Header with Avatar and Title */}
      <div className="flex items-center gap-3 mb-4">
        <div className="relative w-10 h-10 rounded-full overflow-hidden">
          <Image
            src={challenge.creator.avatar}
            alt={challenge.creator.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-lg">{challenge.title}</h3>
          <p className="text-sm text-gray-400">by {challenge.creator.name}</p>
        </div>
      </div>

      {/* Stake Amount */}
      <div className="mb-4">
        <p className="text-sm text-gray-400">Stake Amount</p>
        <p className="text-xl font-bold text-primary">{challenge.stakeAmount} USDC</p>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-green-400">YES: {challenge.yesBets} USDC</span>
          <span className="text-red-400">NO: {challenge.noBets} USDC</span>
        </div>
        <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
          <div className="flex h-full">
            <div
              className="bg-green-500"
              style={{ width: `${yesPercentage}%` }}
            />
            <div
              className="bg-red-500"
              style={{ width: `${noPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Deadline */}
      <p className="text-xs text-gray-500 mb-4">
        Deadline: {format(challenge.deadline, "MMM d, yyyy")}
      </p>

      {/* Bet Buttons */}
      <div className="flex gap-3">
        <TransactionButton
          challengeId={challenge.id}
          side="yes"
          amount={challenge.stakeAmount}
          onSuccess={() => onBet(challenge.id, "yes")}
        />
        <TransactionButton
          challengeId={challenge.id}
          side="no"
          amount={challenge.stakeAmount}
          onSuccess={() => onBet(challenge.id, "no")}
        />
      </div>
    </div>
  );
}

