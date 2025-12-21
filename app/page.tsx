"use client";

import { useState } from "react";
import { ChallengeCard } from "@/components/ChallengeCard";
import { WalletConnect } from "@/components/WalletConnect";
import { mockChallenges } from "@/lib/mock-data";
import { Challenge } from "@/lib/types";
import Link from "next/link";

export default function Home() {
  const [challenges, setChallenges] = useState<Challenge[]>(mockChallenges);

  const handleBet = (challengeId: number, side: "yes" | "no") => {
    // Update UI optimistically after successful bet
    const challenge = challenges.find((c) => c.id === challengeId);
    if (!challenge) return;

    setChallenges((prev) =>
      prev.map((c) =>
        c.id === challengeId
          ? {
              ...c,
              yesBets: side === "yes" ? c.yesBets + challenge.stakeAmount : c.yesBets,
              noBets: side === "no" ? c.noBets + challenge.stakeAmount : c.noBets,
              totalStaked: c.totalStaked + challenge.stakeAmount,
            }
          : c
      )
    );
  };

  return (
    <main className="min-h-screen p-4 pb-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Rackd</h1>
          <div className="flex items-center gap-3">
            <WalletConnect />
            <Link
              href="/create"
              className="bg-primary text-black font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition-opacity"
            >
              Create
            </Link>
          </div>
        </div>

        {/* Challenge Feed */}
        <div>
          {challenges.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              onBet={handleBet}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

