"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChallengeCard } from "@/components/ChallengeCard";
import { WalletConnect } from "@/components/WalletConnect";
import { mockChallenges } from "@/lib/mock-data";
import { Challenge } from "@/lib/types";

type WelcomeState = "splash" | "intro" | "feed";

export default function Home() {
  // Check if welcome flow was already completed
  const [welcomeState, setWelcomeState] = useState<WelcomeState>(() => {
    if (typeof window !== "undefined") {
      return sessionStorage.getItem("welcomeComplete") === "true" ? "feed" : "splash";
    }
    return "splash";
  });
  const [challenges, setChallenges] = useState<Challenge[]>(mockChallenges);

  // Auto-transition from splash to intro after 1.5 seconds
  useEffect(() => {
    if (welcomeState === "splash") {
      const timer = setTimeout(() => {
        setWelcomeState("intro");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [welcomeState]);

  const handleEnterArena = () => {
    // Mark welcome flow as complete
    sessionStorage.setItem("welcomeComplete", "true");
    // Dispatch custom event for BottomNav to listen
    window.dispatchEvent(new Event("welcomeComplete"));
    setWelcomeState("feed");
  };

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
    <main className="min-h-screen relative overflow-hidden">
      <AnimatePresence mode="wait">
        {/* State 1: Splash Screen */}
        {welcomeState === "splash" && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 bg-black flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h1 className="text-6xl font-bold text-primary">RACKD</h1>
            </motion.div>
          </motion.div>
        )}

        {/* State 2: Intro Screen */}
        {welcomeState === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 bg-black flex items-center justify-center z-50"
          >
            <div className="max-w-md mx-auto px-6 text-center">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
              >
                <h1 className="text-5xl font-bold text-white mb-4">
                  Proof of Sweat.
                </h1>
              </motion.div>
              
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
                className="text-xl text-gray-400 mb-12"
              >
                The social prediction market for physical performance.
              </motion.p>

              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleEnterArena}
                className="w-full bg-primary text-black font-bold py-4 px-8 rounded-xl text-lg hover:opacity-90 transition-opacity"
              >
                ENTER THE ARENA
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* State 3: Main Feed */}
        {welcomeState === "feed" && (
          <motion.div
            key="feed"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ 
              type: "spring", 
              damping: 25, 
              stiffness: 200,
              duration: 0.6 
            }}
            className="p-4 min-h-screen"
          >
            <div className="max-w-md mx-auto">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Rackd</h1>
                <WalletConnect />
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
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
