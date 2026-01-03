"use client";

import { ChevronDown, Clock, ArrowRight, AlertTriangle, ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SuggestiveSearch } from "@/components/ui/SuggestiveSearch";

const FILTER_OPTIONS = ["All", "Cardio", "Strength", "Crossfit", "1v1"];
const SORT_OPTIONS = ["Highest Pool", "Ending Soon", "Most Bets", "Newest"];

// Challenge Card Component
const ChallengeCard = ({
    id,
    title,
    creator,
    creatorAvatar,
    minStake,
    totalPool,
    timeLeft,
    image,
    status,
    tags = []
}: {
    id: string;
    title: string;
    creator: string;
    creatorAvatar: string;
    minStake: string;
    totalPool: string;
    timeLeft: string;
    image: string;
    status: 'live' | 'ending';
    tags?: string[];
}) => {
    const isEnding = status === 'ending';
    
    return (
        <Link 
            href={`/challenge/${id}`}
            className={`group relative flex flex-col overflow-hidden rounded-[24px] bg-[#1a1f10] shadow-lg active:scale-[0.99] transition-transform duration-200 cursor-pointer hover:bg-[#1f2414] ${isEnding ? 'opacity-90' : ''}`}
        >
            {/* Background Image Area */}
            <div className={`relative h-48 w-full overflow-hidden ${isEnding ? 'grayscale-[50%]' : ''}`}>
                {/* Status Badges */}
                <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                    {status === 'live' && (
                        <span className="bg-primary/90 text-[#0a0d06] text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider backdrop-blur-sm">
                            Live
                        </span>
                    )}
                    {status === 'ending' && (
                        <span className="bg-orange-500/90 text-white text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider backdrop-blur-sm">
                            Ending Soon
                        </span>
                    )}
                    {tags.map((tag, i) => (
                        <span key={i} className="bg-black/50 text-white text-xs font-bold px-2.5 py-1 rounded-md backdrop-blur-md">
                            {tag}
                        </span>
                    ))}
                </div>
                
                <Image
                    src={image}
                    alt={title}
                    width={400}
                    height={192}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f10] via-[#1a1f10]/20 to-transparent" />
            </div>

            {/* Card Content */}
            <div className="relative -mt-12 flex flex-col gap-3 px-4 pb-4">
                {/* Title */}
                <div>
                    <h3 className="text-white text-2xl font-extrabold leading-tight tracking-tight drop-shadow-md">{title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                        <div className="w-5 h-5 rounded-full bg-gray-600 overflow-hidden border border-white/20">
                            <Image
                                src={creatorAvatar}
                                alt={`Avatar of ${creator}`}
                                width={20}
                                height={20}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <p className="text-[#c1ce8d] text-xs font-medium">
                            Created by <span className="text-white">{creator}</span>
                        </p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3 mt-1">
                    <div className="bg-[#0a0d06] rounded-xl p-3 border border-[#2a3318]">
                        <p className="text-[#c1ce8d] text-xs font-medium uppercase tracking-wider mb-0.5">Min Stake</p>
                        <p className="text-white text-lg font-bold font-mono">{minStake}</p>
                    </div>
                    <div className="bg-[#2a3318] rounded-xl p-3 border border-primary/30 relative overflow-hidden">
                        <p className="text-primary/80 text-xs font-bold uppercase tracking-wider mb-0.5">Total Pool</p>
                        <p className="text-primary text-xl font-bold font-mono">{totalPool}</p>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-1 pt-3 border-t border-[#2a3318]">
                    <div className={`flex items-center gap-1.5 ${isEnding ? 'text-orange-400' : 'text-[#c1ce8d]'}`}>
                        {isEnding ? (
                            <AlertTriangle className="w-4 h-4" />
                        ) : (
                            <Clock className="w-4 h-4" />
                        )}
                        <span className="text-xs font-semibold tabular-nums">{timeLeft}</span>
                    </div>
                    <span className="text-white text-sm font-bold flex items-center gap-1 group-hover:text-primary transition-colors">
                        Details
                        <ArrowRight className="w-4 h-4" />
                    </span>
                </div>
            </div>
        </Link>
    );
};

export const MobileExplore = () => {
    const [activeFilter, setActiveFilter] = useState("All");
    const [activeSort, setActiveSort] = useState("Highest Pool");
    const [showSortDropdown, setShowSortDropdown] = useState(false);

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0a0d06] pb-24">
            {/* Header - Glassmorphism style */}
            <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-[#1a1f10]/90 to-[#0a0d06]/80 backdrop-blur-xl border-b border-white/5">
                <button className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition active:scale-95 backdrop-blur-sm">
                    <ArrowLeft className="w-4 h-4" />
                </button>
                <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center uppercase">
                    Explore
                </h2>
                <div className="size-9" />
            </header>

            {/* Search Bar - Suggestive Search */}
            <div className="px-4 py-2 mt-2">
                <SuggestiveSearch 
                    suggestions={["Search challenges", "Find workouts", "Discover competitions", "Browse users"]}
                    effect="typewriter"
                    onChange={(query) => console.log('Searching:', query)}
                />
            </div>

            {/* Filter Chips */}
            <div className="w-full overflow-x-auto scrollbar-hide py-2 pl-4">
                <div className="flex gap-2 w-max pr-4">
                    {FILTER_OPTIONS.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`flex h-9 items-center justify-center rounded-full px-5 transition-all active:scale-95 ${
                                activeFilter === filter
                                    ? 'bg-primary text-[#0a0d06] font-bold'
                                    : 'bg-[#1a1f10] border border-[#2a3318] text-[#c1ce8d] font-medium hover:bg-[#2a3318]'
                            }`}
                        >
                            <span className="text-sm">{filter}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Sort Row */}
            <div className="flex items-center justify-between px-4 py-2 mb-2 relative">
                <p className="text-[#c1ce8d] text-sm font-medium">Showing 24 Active</p>
                <div className="relative">
                    <button 
                        onClick={() => setShowSortDropdown(!showSortDropdown)}
                        className="flex items-center gap-1 text-white text-sm font-bold bg-[#1a1f10] px-3 py-1.5 rounded-lg active:scale-95 transition-transform border border-transparent hover:border-primary/30"
                    >
                        {activeSort}
                        <ChevronDown className={`w-4 h-4 text-primary transition-transform ${showSortDropdown ? 'rotate-180' : ''}`} />
                    </button>
                    {showSortDropdown && (
                        <div className="absolute right-0 top-full mt-2 w-40 bg-[#1a1f10] border border-[#2a3318] rounded-xl shadow-xl z-50 overflow-hidden">
                            {SORT_OPTIONS.map((option) => (
                                <button
                                    key={option}
                                    onClick={() => {
                                        setActiveSort(option);
                                        setShowSortDropdown(false);
                                    }}
                                    className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors ${activeSort === option ? 'bg-primary/20 text-primary' : 'text-white hover:bg-white/5'}`}
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Click outside to close dropdown */}
            {showSortDropdown && (
                <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowSortDropdown(false)}
                />
            )}

            {/* Challenge List */}
            <div className="flex flex-col gap-5 px-4 pb-8">
                <ChallengeCard
                    id="5k-run"
                    title="Sub 20-min 5k Run"
                    creator="@FitBeast"
                    creatorAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuAKcCNw5DGMODPgzqBBIyOnlA4CzWNdwgC_cpvpXf1xD_euyYVj2l-KLNctBAh-K8dvJ85k-aE5KJtBj5nt3ZvglEM5oA_mr90dlm-dVvr5LKTFkvhQOt1O-tHmRA6C4xCuX8ZblR0nVKkBrEMG_fU81OA"
                    minStake="0.05 ETH"
                    totalPool="2.4 ETH"
                    timeLeft="04h 23m left"
                    image="https://lh3.googleusercontent.com/aida-public/AB6AXuCos6f10sin-KqRd7PEC4ALpNzbvMwHdMp5i2nOhCZEEzpUO9HOH6jyEy7OEdaYJ6OVfYAtW--PF1mPTGN0a5yy9JcCtcnACYchInDnx9yMGK38mxtykeYgZ7RGEaT9iWe5As5lj1KSYiSqmkHkfYpKCztWqTGsVU-enboxCzeyd60k8OHQg7m9U36OoHqs_zIJfCm0rHP5nF6McQkDj7UHlZs2thiSDlJZD2qk4aF50WP1_84vdbZu7r5cDN5RPpO7eYxSTTeZUg"
                    status="live"
                />

                <ChallengeCard
                    id="100-pushups"
                    title="100 Pushups in 2 Mins"
                    creator="@PushKing"
                    creatorAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDgozrwBPtW4YKmo7LKyyR5bCbhYuz2D6KmRAaxFtIFUVIK14Jz3JBECpDBbkSEtvixSHk22kUCo5d7CP_xOGellfaJvJCzP77DjqKf5GgYRzjajh9Ch4pRNJDQeabNEAwqyfGdvrgOLSWCJ3kwL7SuYtUCV3SI3mzMh8izICvaD3VvesZK-oLlZU17CdVUQ2UJ2ErX5A8TrDFpHBs_1Fj_T-QMFceAcBol0YCgEAK_MiQvvgq3tJ6u8ZblR0nVKkBrEMG_fU81OA"
                    minStake="0.1 ETH"
                    totalPool="5.2 ETH"
                    timeLeft="12h 45m left"
                    image="https://lh3.googleusercontent.com/aida-public/AB6AXuD28ZmmzJwU5UBjg_AFn8eOCtoTXteerVx_8-OOg9qn2U9vav5V7__SuQPlRShr4Jdgzj2YSU3kmDoNVqEhxHQPxPAr9y0q0rlQY4OWUyoXAjuhNxE9MGdI2WktghbrVcl2Ik7SFPS11GLkiZu9qY5L2vXvj49PR0cjG8Z4IyuY-d_b-PbKjty-Sth9-w0GE_H74nL60mqyNt2gvcjBKDfHnC4BxmkuCVJhPQ7yRMzECtNK4J29TVVqNlKmOE3Ef5W9focQdNaTKg"
                    status="live"
                    tags={["1v1"]}
                />

                <ChallengeCard
                    id="murph-daily"
                    title="Daily Murph Challenge"
                    creator="@CrossCoach"
                    creatorAvatar="https://lh3.googleusercontent.com/aida-public/AB6AXuA_T64cyUU8TI2aifxkPuttnFqIZuaJAxTeQ_k9pcZRq1CrDfw1pDfmzQgUN38M0zp0zsnXPZiYA0pFbdcf6NijdaQUBJ9VKNrQ6i2K0mTNN_cWWOLZgKlIN82UBV5McvtdUKrboFYsod5DBmdwJEliiWmn0u_7hCBjgEKu6qpMK43wzOF_MC_ZHH6DfUf0Ru1XrQs4kYYklDkSDsCv1HxHC9TPZIZCxUOYAb6qRYPtu69swRNa28atorM3MvYlSS-1owav1Ajq2Q"
                    minStake="0.02 ETH"
                    totalPool="1.1 ETH"
                    timeLeft="00h 15m left"
                    image="https://lh3.googleusercontent.com/aida-public/AB6AXuB6QxIAV6C7s6Uk6lAeG5ailTWZZJaO4PXncBsTPg5Wr7oa-sZT10awZpgMn5mXMWc6KaZR7BtRuFwp1HNfQLP3_g-HvhD70yT8h7YthwztFYC8xnN-s_zdKxLpZc-6ubFnVP94dpISqJ57gTZ7oI5fNVDNMzS-vDA3V1BZPsbf7Oj6vvpOCwD-8BGHPn5u8FGRwz8jRaL18nNw1N5_mFJeoBQ3k165yUluBYzuZ-whYjlCPA-9w-ek2BbnL1DdshUAHBgo_B5-bw"
                    status="ending"
                />

                {/* Loading Spinner */}
                <div className="flex justify-center py-6">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                </div>
            </div>
        </div>
    );
};
