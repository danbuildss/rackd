"use client";

import { useAccount } from "wagmi";
import { WalletConnect } from "@/components/WalletConnect";

export default function ProfilePage() {
  const { address, isConnected } = useAccount();

  return (
    <main className="min-h-screen p-4 pb-24">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Profile</h1>
          <p className="text-gray-400">Your betting history and stats</p>
        </div>

        {/* Wallet Connection */}
        {!isConnected && (
          <div className="bg-gray-900 rounded-xl p-6 mb-6 border border-gray-800">
            <p className="text-gray-400 mb-4">Connect your wallet to view your profile</p>
            <WalletConnect />
          </div>
        )}

        {/* Connected Wallet Info */}
        {isConnected && address && (
          <div className="space-y-6">
            {/* Wallet Address */}
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <h2 className="text-sm font-medium text-gray-400 mb-2">Wallet Address</h2>
              <p className="text-sm font-mono break-all">{address}</p>
            </div>

            {/* Stats Placeholder */}
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <h2 className="text-lg font-semibold mb-4">Your Stats</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Challenges Created</span>
                  <span className="text-xl font-bold">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Bets Placed</span>
                  <span className="text-xl font-bold">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Total Won</span>
                  <span className="text-xl font-bold text-primary">0 USDC</span>
                </div>
              </div>
            </div>

            {/* History Placeholder */}
            <div className="bg-gray-900 rounded-xl p-6 border border-gray-800">
              <h2 className="text-lg font-semibold mb-4">Betting History</h2>
              <p className="text-gray-400 text-sm">No betting history yet. Start placing bets to see your activity here.</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

