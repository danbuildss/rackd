"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseUnits } from "viem";
import { RACKD_ABI, RACKD_CONTRACT_ADDRESS } from "@/lib/contract-abi";
import Link from "next/link";

export default function CreatePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [stake, setStake] = useState("");

  const {
    writeContract: createChallenge,
    data: hash,
    isPending: isCreating,
    error: createError,
  } = useWriteContract();

  const { isLoading: isWaiting, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  useEffect(() => {
    if (isSuccess) {
      router.push("/");
    }
  }, [isSuccess, router]);

  const loading = isCreating || isWaiting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !deadline || !stake) return;

    try {
      const deadlineDate = new Date(deadline);
      const deadlineTimestamp = BigInt(Math.floor(deadlineDate.getTime() / 1000));
      const stakeAmount = parseUnits(stake, 6); // Convert to USDC decimals (6 decimals)

      createChallenge({
        address: RACKD_CONTRACT_ADDRESS,
        abi: RACKD_ABI,
        functionName: "createChallenge",
        args: [title, deadlineTimestamp, stakeAmount],
      });
    } catch (error) {
      console.error("Error creating challenge:", error);
    }
  };

  // Get minimum date (today)
  const minDate = new Date().toISOString().split("T")[0];

  return (
    <main className="min-h-screen p-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/"
            className="text-gray-400 hover:text-white transition-colors"
          >
            ← Back
          </Link>
          <h1 className="text-3xl font-bold">Create Challenge</h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Challenge Title */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium mb-2">
              Challenge Title
            </label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Bench 225 lbs"
              className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
              required
            />
          </div>

          {/* Deadline Date */}
          <div>
            <label htmlFor="deadline" className="block text-sm font-medium mb-2">
              Deadline Date
            </label>
            <input
              type="date"
              id="deadline"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              min={minDate}
              className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary"
              required
            />
          </div>

          {/* Stake Amount */}
          <div>
            <label htmlFor="stake" className="block text-sm font-medium mb-2">
              Stake Amount (USDC)
            </label>
            <input
              type="number"
              id="stake"
              value={stake}
              onChange={(e) => setStake(e.target.value)}
              placeholder="50"
              min="0"
              step="0.01"
              className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-black font-semibold py-3 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (isCreating ? "Creating..." : "Confirming...") : "Create Challenge"}
          </button>
          {createError && (
            <p className="text-sm text-red-400 mt-2">
              {createError.message || "Failed to create challenge"}
            </p>
          )}
        </form>
      </div>
    </main>
  );
}

