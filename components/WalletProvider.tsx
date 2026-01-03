"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface WalletContextType {
    isConnected: boolean;
    address: string | null;
    connect: () => void;
    disconnect: () => void;
}

const WalletContext = createContext<WalletContextType | null>(null);

export const useWallet = () => {
    const context = useContext(WalletContext);
    if (!context) throw new Error("useWallet must be used within WalletProvider");
    return context;
};

export const WalletProvider = ({ children }: { children: ReactNode }) => {
    const [isConnected, setIsConnected] = useState(false);
    const [address, setAddress] = useState<string | null>(null);

    const connect = () => {
        // Mock wallet connection
        setIsConnected(true);
        setAddress("0x1234...5678");
    };

    const disconnect = () => {
        setIsConnected(false);
        setAddress(null);
    };

    return (
        <WalletContext.Provider value={{ isConnected, address, connect, disconnect }}>
            {children}
        </WalletContext.Provider>
    );
};

// Wallet display component for header
export const WalletButton = () => {
    const { isConnected, address, connect, disconnect } = useWallet();

    if (isConnected) {
        return (
            <button
                onClick={disconnect}
                className="px-3 py-2 bg-[#111] border border-[#333] rounded-xl text-sm text-white font-mono"
            >
                {address}
            </button>
        );
    }

    return (
        <button
            onClick={connect}
            className="px-4 py-2 bg-[#CCFF00] text-black rounded-xl text-sm font-semibold"
        >
            Connect
        </button>
    );
};
