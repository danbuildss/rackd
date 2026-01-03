"use client";

import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff, TrendingUp, PlusCircle, Wallet, ArrowRight, ChevronRight } from "lucide-react";
import { useState } from "react";

// Circular Progress Component
const CircularProgress = ({ percentage, color = "text-primary" }: { percentage: number; color?: string }) => (
    <div className="relative h-10 w-10">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
            <path
                className="text-white/10"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
            />
            <path
                className={color}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeDasharray={`${percentage}, 100`}
                strokeLinecap="round"
                strokeWidth="4"
            />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white">
            {percentage}%
        </div>
    </div>
);

// Battle Item Component
const BattleItem = ({
    id,
    opponent,
    challenge,
    timeLeft,
    pot,
    progress,
    progressColor = "text-primary",
    isLive = false,
    avatar
}: {
    id: string;
    opponent: string;
    challenge: string;
    timeLeft: string;
    pot: number;
    progress: number;
    progressColor?: string;
    isLive?: boolean;
    avatar: string;
}) => (
    <Link 
        href={`/challenge/${id}`}
        className="flex items-center justify-between gap-3 rounded-2xl bg-[#2f3617] p-3 border border-[#5f6b2e]/30 shadow-sm active:scale-[0.99] transition-transform cursor-pointer hover:bg-[#3a4220]"
    >
        <div className="flex items-center gap-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#5f6b2e]">
                <Image
                    className="h-full w-full object-cover"
                    src={avatar}
                    alt={`Portrait of ${opponent}`}
                    width={56}
                    height={56}
                />
                <div className={`absolute bottom-0 right-0 h-3 w-3 rounded-full ${isLive ? 'bg-green-500' : 'bg-primary'} border border-[#2f3617]`} />
            </div>
            <div className="flex flex-col">
                <p className="text-white text-base font-bold leading-tight">vs. {opponent}</p>
                <p className="text-white/80 text-sm font-medium">{challenge}</p>
                <div className="mt-1 flex items-center gap-2">
                    {isLive ? (
                        <span className="text-primary text-xs font-bold animate-pulse">Live Now</span>
                    ) : (
                        <span className="text-[#c1ce8d] text-xs">{timeLeft}</span>
                    )}
                    <span className="h-1 w-1 rounded-full bg-[#c1ce8d]" />
                    <span className="text-primary text-xs font-bold">Pot: ${pot}</span>
                </div>
            </div>
        </div>
        <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1">
                <span className="text-xs text-[#c1ce8d] font-bold">YOU</span>
            </div>
            <CircularProgress percentage={progress} color={progressColor} />
        </div>
    </Link>
);

// Trending Card Component
const TrendingCard = ({
    id,
    category,
    title,
    participants,
    buyIn,
    image
}: {
    id: string;
    category: string;
    title: string;
    participants: number;
    buyIn: number;
    image: string;
}) => (
    <Link 
        href={`/challenge/${id}`}
        className="min-w-60 snap-center rounded-2xl bg-[#2f3617] border border-[#5f6b2e] overflow-hidden flex flex-col cursor-pointer hover:bg-[#3a4220] transition-colors active:scale-[0.98]"
    >
        <div className="relative h-28 w-full bg-gray-800">
            <Image
                className="h-full w-full object-cover opacity-80"
                src={image}
                alt={title}
                width={240}
                height={112}
            />
            <div className="absolute top-2 left-2 rounded-md bg-black/60 px-2 py-1 text-xs font-bold text-white backdrop-blur-md">
                {category}
            </div>
        </div>
        <div className="flex flex-col gap-3 p-4">
            <div>
                <h4 className="text-white font-bold text-lg leading-tight">{title}</h4>
                <p className="text-[#c1ce8d] text-sm mt-1">{participants} Participants</p>
            </div>
            <div className="flex items-center justify-between mt-auto">
                <div className="text-primary font-bold text-sm bg-primary/10 px-2 py-1 rounded">
                    Buy-in: ${buyIn}
                </div>
                <div className="h-8 w-8 rounded-full bg-white text-[#20240f] flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                </div>
            </div>
        </div>
    </Link>
);

interface MobileHomeProps {
    onViewAllChallenges?: () => void;
}

export const MobileHome = ({ onViewAllChallenges }: MobileHomeProps) => {
    const [showDepositModal, setShowDepositModal] = useState(false);
    const [showBalance, setShowBalance] = useState(true);

    return (
        <div className="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden pb-24 bg-[#0a0d06]">
            {/* Header */}
            <header className="sticky top-0 z-40 flex items-center justify-between bg-gradient-to-b from-[#1a1f10]/90 to-[#0a0d06]/80 px-4 py-2 backdrop-blur-xl border-b border-white/5">
                <div className="flex items-center gap-2">
                    <Image
                        src="/logo.png"
                        alt="RACKD Logo"
                        width={32}
                        height={32}
                        className="rounded-lg"
                    />
                    <h2 className="text-white text-lg font-extrabold tracking-tight">RACKD</h2>
                </div>
                <button className="flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 px-3 py-1.5 active:scale-95 transition-transform">
                    <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                    <p className="text-[#c1ce8d] text-sm font-bold tracking-wide">0x...1234</p>
                </button>
            </header>

            {/* Hero Balance Card */}
            <div className="p-4">
                <div className="relative flex flex-col items-start justify-center overflow-hidden rounded-2xl bg-[#2f3617] p-1 shadow-lg border border-[#5f6b2e] group">
                    {/* Abstract BG */}
                    <div 
                        className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDRw5Ax25RnOHHstHO9Ta2mTxE4uJ9KmLhOND4KlbZYrHQgZpo1MzJsuGjHzLgCHcnqnY9XEFbz0psqMGeQML8csqpZK5-9djqxZbs6vo2Y5LFVZFRg9bGIOb5MrXaY_k7nu2I8ABXTen8AxWBQQWIzwYSJT1uCm7i9v0Pvt1pbJAWxMmiLD6OSMUKu-b4lg1hOVw8XIcTEUTlo8mWrZIGDR5tpWRMp1YdnRg9PuSOCX-roJ2b1DbeBp8lrwSqhr9uJIjj5LARUAw")' }}
                    />
                    <div className="absolute inset-0 z-0 bg-linear-to-r from-[#0a0d06]/80 to-transparent" />
                    <div className="relative z-10 flex w-full flex-col gap-4 p-5">
                        <div className="flex items-center justify-between">
                            <p className="text-[#c1ce8d] text-sm font-bold uppercase tracking-wider">Total Staked</p>
                            <button 
                                onClick={() => setShowBalance(!showBalance)}
                                className="p-1 rounded-full hover:bg-white/10 transition-colors active:scale-95"
                            >
                                {showBalance ? (
                                    <Eye className="w-5 h-5 text-[#c1ce8d]" />
                                ) : (
                                    <EyeOff className="w-5 h-5 text-[#c1ce8d]" />
                                )}
                            </button>
                        </div>
                        <div className="flex flex-col gap-1">
                            <h1 className="text-4xl font-extrabold tracking-tight text-white">
                                {showBalance ? (
                                    <>$1,240.50 <span className="text-lg text-[#c1ce8d] font-medium">USDC</span></>
                                ) : (
                                    <>******* <span className="text-lg text-[#c1ce8d] font-medium">USDC</span></>
                                )}
                            </h1>
                            <div className="flex items-center gap-2">
                                <span className="flex items-center text-primary bg-primary/10 px-2 py-0.5 rounded text-sm font-bold">
                                    <TrendingUp className="w-4 h-4 mr-1" />
                                    {showBalance ? '+$120' : '***'}
                                </span>
                                <p className="text-[#c1ce8d] text-sm font-medium">This Week</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-3 px-4 pb-2">
                <Link 
                    href="/create"
                    className="flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary text-[#20240f] transition-all active:scale-95 hover:bg-primary/90"
                >
                    <PlusCircle className="w-5 h-5" />
                    <span className="text-base font-bold tracking-tight">New Wager</span>
                </Link>
                <button 
                    onClick={() => setShowDepositModal(true)}
                    className="flex h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2f3617] border border-[#5f6b2e] text-white transition-all active:scale-95 hover:bg-[#5f6b2e]"
                >
                    <Wallet className="w-5 h-5 text-[#c1ce8d]" />
                    <span className="text-base font-bold tracking-tight">Deposit</span>
                </button>
            </div>

            <div className="h-6" />

            {/* Active Battles Section */}
            <section className="flex flex-col gap-4">
                {/* Header */}
                <div className="px-4">
                    <div className="flex items-center justify-between rounded-xl bg-[#2f3617]/50 p-4 border border-[#5f6b2e]/50 backdrop-blur-sm">
                        <div className="flex flex-col">
                            <h3 className="text-white text-lg font-bold leading-tight">Your Active Battles</h3>
                            <p className="text-[#c1ce8d] text-xs font-medium">2 ongoing wagers</p>
                        </div>
                        <button 
                            onClick={onViewAllChallenges}
                            className="group flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                        >
                            View All
                            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </button>
                    </div>
                </div>

                {/* List Items */}
                <div className="flex flex-col gap-3 px-4">
                    <BattleItem
                        id="battle-1"
                        opponent="@GymBro99"
                        challenge="10k Run Challenge"
                        timeLeft="Ends in 2h"
                        pot={50}
                        progress={80}
                        progressColor="text-primary"
                        avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDANtC7ScrFBykSoKbgRt8JjEGewZfYxuaXgodHWbNekGn4h3gAO3Ea7hxzlFIKqhuvkCJbtwNrSCIuGRrJIZN608w4WAR79z-Ri1RU2kANCRzuuCXu0mFVCsYbv5_rPRQzn1_QXgENDCgCbpEY9lbG2fPuTXu9B2Tbb96dQ5bv3qCbjElzJQmO_a0vuzlYZ9ByFNlywuesZ6ar-ScQ-BKUwbAZiD9CWYc56x--3h-2C5d5dqOYAzq3nqurr0O6lq5q7DxjFlRuqQ"
                    />
                    <BattleItem
                        id="battle-2"
                        opponent="@SarahFit"
                        challenge="500 Cal Burn"
                        timeLeft="Live Now"
                        pot={20}
                        progress={45}
                        progressColor="text-yellow-400"
                        isLive={true}
                        avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDePnq7FAFqAI56ruzGiJs1SSIfQtaiyXmxHWBDuL97oDEE1loH91M8BZ_0Vm8ReWyD1XCaexRIirml1X4pxmTu3gUS_JJGhmAIlx58Cm3hHBQ8YR3Bc2ia-COMkZ-KrZGrUXyH1Kwbv4OAcfZ4SN1rgRaZEIzZSUjrdxbG2IFVjkJSWwxVHQTZtX7W7jH7NMzeipg8Db3xVK3_v0mWf2QiTMtU0Ergbwya986RI2IPwCb0BJbyzLvhs57na3iIatBWBXKP-axhPQ"
                    />
                </div>
            </section>

            <div className="h-8" />

            {/* Trending Bets Section */}
            <section className="flex flex-col gap-4">
                <div className="flex items-center justify-between px-4">
                    <h3 className="text-white text-lg font-bold">Trending Now</h3>
                    <TrendingUp className="w-5 h-5 text-[#c1ce8d]" />
                </div>
                <div className="scrollbar-hide flex snap-x gap-4 overflow-x-auto px-4 pb-4">
                    <TrendingCard
                        id="trending-1"
                        category="Running"
                        title="Weekend 5k"
                        participants={300}
                        buyIn={10}
                        image="https://lh3.googleusercontent.com/aida-public/AB6AXuADSoPYHztO0Yt-JQqcHhEq_qU8M8RUu6nZiyppbl4D1I1eXVTjvBTrAJh9ETNR2wjABb2O3ghQMp9VekrVjc8VXw198y-u7zOSUtqKSdvfx7DtSsWioAaqnrjCgEk4BnD_eXxCV5tB6zsKzp7PlrQJBupMgqxWlaodV2qQKI7mf6KnrudtTpKD5zDMr-t61NO3usI0UfN2ZKVweUbIhnDbpYbg_9cO9Z92K4bhhDK4ALAEFzRp5Zk4YBB4G0Cy_B9CjDXkFsFmcw"
                    />
                    <TrendingCard
                        id="trending-2"
                        category="HIIT"
                        title="Murph Challenge"
                        participants={50}
                        buyIn={25}
                        image="https://lh3.googleusercontent.com/aida-public/AB6AXuA6lZ8gHqQB1ottaalMjGl-WKyaVjyHAJnenwXv3r81SciC9lF4jOABgwJS_Rj7qFVQ78Uyx3yto2kNUxmLgs-xBl7uKAiJ-2jJUGNnNnCm7u_U-AdCSeCwIavmliovJtv_7LOq_SwKLot4dl2PuvY5dck1Rj_AMqg8ESZvJJJuE9LopleDWwq1KZZomCcxZGkQncpzzs7_0LXcDdxFrpX2RFeR-DPp0aTXG5lIU7J9Q0apzgnMcVKL4XeWtmWY7lPhdLLn-_dvSQ"
                    />
                    <TrendingCard
                        id="trending-3"
                        category="Yoga"
                        title="30 Day Flow"
                        participants={120}
                        buyIn={50}
                        image="https://lh3.googleusercontent.com/aida-public/AB6AXuCfUgJMAa59Xi5zSE6cOMYTGQ7UoFGH8FKax4aLi___R7LkneMxWW80z-OufCEryMVjrH_u0FWs8bR98rVd_mkIKce8Of2MSFFDUyZsberD1htOzSPvrENTAL6aoZGr9-q1Pv6muaOYOxSaYUDkET78EgZpMK6rFWrz4IAEgsfOfEmddGnQaqnbuyf1vMe1ok55c3XZVn2TZ58ZQH6sKAxDgj-2AMBvlaris3D1pzoPBWfKyAG9GqE2WIK6GRVN1-8imhNxv-o03g"
                    />
                </div>
            </section>

            {/* Deposit Modal */}
            {showDepositModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div 
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setShowDepositModal(false)}
                    />
                    <div className="relative z-10 w-[90%] max-w-sm bg-[#1a1f10] rounded-3xl border border-[#5f6b2e] p-6 shadow-2xl">
                        <h3 className="text-xl font-bold text-white mb-4">Deposit Funds</h3>
                        <p className="text-[#c1ce8d] text-sm mb-6">Send USDC to your wallet address to deposit funds.</p>
                        <div className="bg-[#0a0d06] rounded-xl p-4 border border-[#2a3318] mb-6">
                            <p className="text-xs text-[#c1ce8d] mb-2">Your Wallet Address</p>
                            <p className="text-white font-mono text-sm break-all">0x1234...5678abcd</p>
                        </div>
                        <button 
                            onClick={() => setShowDepositModal(false)}
                            className="w-full bg-primary text-[#0a0d06] font-bold py-3 rounded-xl active:scale-95 transition-transform"
                        >
                            Done
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
