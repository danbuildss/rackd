"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Plus, Users, Clock, DollarSign, ChevronRight, Trophy } from "lucide-react";

// Mock data for user's created challenges
const MY_CHALLENGES = [
    {
        id: "my-1",
        title: "10k Run Challenge",
        description: "Complete a 10k run under 50 minutes",
        participants: 12,
        pot: 50,
        status: "active",
        timeLeft: "2h 30m",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuADSoPYHztO0Yt-JQqcHhEq_qU8M8RUu6nZiyppbl4D1I1eXVTjvBTrAJh9ETNR2wjABb2O3ghQMp9VekrVjc8VXw198y-u7zOSUtqKSdvfx7DtSsWioAaqnrjCgEk4BnD_eXxCV5tB6zsKzp7PlrQJBupMgqxWlaodV2qQKI7mf6KnrudtTpKD5zDMr-t61NO3usI0UfN2ZKVweUbIhnDbpYbg_9cO9Z92K4bhhDK4ALAEFzRp5Zk4YBB4G0Cy_B9CjDXkFsFmcw"
    },
    {
        id: "my-2",
        title: "500 Cal Burn",
        description: "Burn 500 calories in a single workout session",
        participants: 8,
        pot: 25,
        status: "live",
        timeLeft: "Live Now",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6lZ8gHqQB1ottaalMjGl-WKyaVjyHAJnenwXv3r81SciC9lF4jOABgwJS_Rj7qFVQ78Uyx3yto2kNUxmLgs-xBl7uKAiJ-2jJUGNnNnCm7u_U-AdCSeCwIavmliovJtv_7LOq_SwKLot4dl2PuvY5dck1Rj_AMqg8ESZvJJJuE9LopleDWwq1KZZomCcxZGkQncpzzs7_0LXcDdxFrpX2RFeR-DPp0aTXG5lIU7J9Q0apzgnMcVKL4XeWtmWY7lPhdLLn-_dvSQ"
    },
    {
        id: "my-3",
        title: "30-Day Yoga Streak",
        description: "Complete yoga session every day for 30 days",
        participants: 45,
        pot: 200,
        status: "completed",
        result: "won",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfUgJMAa59Xi5zSE6cOMYTGQ7UoFGH8FKax4aLi___R7LkneMxWW80z-OufCEryMVjrH_u0FWs8bR98rVd_mkIKce8Of2MSFFDUyZsberD1htOzSPvrENTAL6aoZGr9-q1Pv6muaOYOxSaYUDkET78EgZpMK6rFWrz4IAEgsfOfEmddGnQaqnbuyf1vMe1ok55c3XZVn2TZ58ZQH6sKAxDgj-2AMBvlaris3D1pzoPBWfKyAG9GqE2WIK6GRVN1-8imhNxv-o03g"
    }
];

// Challenge Card Component
const ChallengeCard = ({ challenge }: { challenge: typeof MY_CHALLENGES[0] }) => {
    const isLive = challenge.status === 'live';
    const isCompleted = challenge.status === 'completed';
    
    return (
        <Link 
            href={`/challenge/${challenge.id}`}
            className="flex gap-4 p-4 bg-[#1a1f10] rounded-2xl border border-[#2f3617] hover:bg-[#2a3318] transition-colors active:scale-[0.99]"
        >
            <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                <Image
                    src={challenge.image}
                    alt={challenge.title}
                    fill
                    className="object-cover"
                />
                {isLive && (
                    <div className="absolute top-1 left-1 px-1.5 py-0.5 bg-red-500 rounded text-[10px] font-bold text-white animate-pulse">
                        LIVE
                    </div>
                )}
                {isCompleted && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <Trophy className={`w-8 h-8 ${challenge.result === 'won' ? 'text-primary' : 'text-red-500'}`} />
                    </div>
                )}
            </div>
            <div className="flex-1 flex flex-col justify-between py-0.5">
                <div>
                    <h3 className="text-white font-bold text-base leading-tight">{challenge.title}</h3>
                    <p className="text-[#8a9a5c] text-sm mt-0.5 line-clamp-1">{challenge.description}</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-xs text-[#c1ce8d]">
                        <Users className="w-3.5 h-3.5" />
                        <span>{challenge.participants}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-primary font-bold">
                        <DollarSign className="w-3.5 h-3.5" />
                        <span>{challenge.pot}</span>
                    </div>
                    {!isCompleted && (
                        <div className="flex items-center gap-1 text-xs text-[#c1ce8d]">
                            <Clock className="w-3.5 h-3.5" />
                            <span className={isLive ? 'text-primary animate-pulse' : ''}>{challenge.timeLeft}</span>
                        </div>
                    )}
                    {isCompleted && (
                        <span className={`text-xs font-bold ${challenge.result === 'won' ? 'text-primary' : 'text-red-500'}`}>
                            {challenge.result === 'won' ? 'Won!' : 'Lost'}
                        </span>
                    )}
                </div>
            </div>
            <ChevronRight className="w-5 h-5 text-[#5a6644] self-center" />
        </Link>
    );
};

interface MyChallengesProps {
    onBack: () => void;
}

export const MyChallenges = ({ onBack }: MyChallengesProps) => {
    const activeChallenges = MY_CHALLENGES.filter(c => c.status === 'active' || c.status === 'live');
    const completedChallenges = MY_CHALLENGES.filter(c => c.status === 'completed');

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden bg-[#0a0d06] pb-24">
            {/* Header */}
            <header className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-[#1a1f10]/90 to-[#0a0d06]/80 backdrop-blur-xl border-b border-white/5">
                <button 
                    onClick={onBack}
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition active:scale-95 backdrop-blur-sm"
                >
                    <ArrowLeft className="w-4 h-4" />
                </button>
                <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">
                    Your Challenges
                </h2>
                <Link 
                    href="/create"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-[#0a0d06] transition active:scale-95"
                >
                    <Plus className="w-5 h-5" />
                </Link>
            </header>

            {/* Stats Bar */}
            <div className="px-4 py-4">
                <div className="flex gap-3">
                    <div className="flex-1 bg-[#1a1f10] rounded-xl p-4 border border-[#2f3617]">
                        <p className="text-[#8a9a5c] text-xs font-medium">Active</p>
                        <p className="text-2xl font-bold text-white mt-1">{activeChallenges.length}</p>
                    </div>
                    <div className="flex-1 bg-[#1a1f10] rounded-xl p-4 border border-[#2f3617]">
                        <p className="text-[#8a9a5c] text-xs font-medium">Completed</p>
                        <p className="text-2xl font-bold text-white mt-1">{completedChallenges.length}</p>
                    </div>
                    <div className="flex-1 bg-[#1a1f10] rounded-xl p-4 border border-[#2f3617]">
                        <p className="text-[#8a9a5c] text-xs font-medium">Win Rate</p>
                        <p className="text-2xl font-bold text-primary mt-1">75%</p>
                    </div>
                </div>
            </div>

            {/* Active Challenges */}
            {activeChallenges.length > 0 && (
                <section className="px-4 mb-6">
                    <h3 className="font-bold text-sm uppercase tracking-wider mb-3 text-[#8a9a5c]">
                        Active Challenges
                    </h3>
                    <div className="flex flex-col gap-3">
                        {activeChallenges.map(challenge => (
                            <ChallengeCard key={challenge.id} challenge={challenge} />
                        ))}
                    </div>
                </section>
            )}

            {/* Completed Challenges */}
            {completedChallenges.length > 0 && (
                <section className="px-4">
                    <h3 className="font-bold text-sm uppercase tracking-wider mb-3 text-[#8a9a5c]">
                        Completed
                    </h3>
                    <div className="flex flex-col gap-3">
                        {completedChallenges.map(challenge => (
                            <ChallengeCard key={challenge.id} challenge={challenge} />
                        ))}
                    </div>
                </section>
            )}

            {/* Empty State */}
            {MY_CHALLENGES.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
                    <div className="w-20 h-20 rounded-full bg-[#1a1f10] flex items-center justify-center mb-4">
                        <Trophy className="w-10 h-10 text-[#5a6644]" />
                    </div>
                    <h3 className="text-white font-bold text-lg">No challenges yet</h3>
                    <p className="text-[#8a9a5c] text-sm mt-2 max-w-[250px]">
                        Create your first challenge and start competing!
                    </p>
                    <Link 
                        href="/create"
                        className="mt-6 px-8 py-3 bg-primary text-[#0a0d06] font-bold rounded-full active:scale-95 transition-transform"
                    >
                        Create Challenge
                    </Link>
                </div>
            )}
        </div>
    );
};
