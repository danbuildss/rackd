"use client";

import { useAccount, useConnect, useDisconnect } from "wagmi";

export function WalletConnect() {
  const { address, isConnected } = useAccount();
  const { connect, connectors, isPending } = useConnect();
  const { disconnect } = useDisconnect();

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3">
        <div className="text-sm text-gray-400">
          {address.slice(0, 6)}...{address.slice(-4)}
        </div>
        <button
          onClick={() => disconnect()}
          className="bg-gray-800 text-white px-4 py-2 rounded-xl hover:bg-gray-700 transition-colors text-sm"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      disabled={isPending}
      className="bg-primary text-black font-semibold px-4 py-2 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 text-sm"
    >
      {isPending ? "Connecting..." : "Connect Wallet"}
    </button>
  );
}

