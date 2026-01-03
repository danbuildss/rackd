"use client";

import { 
    Settings, 
    Copy, 
    Pencil, 
    ChevronRight, 
    SlidersHorizontal, 
    Shield, 
    HelpCircle,
    LogOut,
    Flame,
    Rocket,
    Gem,
    Lock
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

// Challenge Card Component
const ChallengeCard = ({
    title,
    subtitle,
    stake,
    image,
    progress,
    progressLabel,
    isPending = false
}: {
    title: string;
    subtitle: string;
    stake: string;
    image: string;
    progress: number;
    progressLabel: string;
    isPending?: boolean;
}) => (
    <div className="group relative overflow-hidden rounded-2xl bg-[#1a1f10] border border-white/5 p-4 hover:border-primary/30 transition-all">
        <div className="flex justify-between items-start mb-3">
            <div className="flex gap-3">
                <div className={`w-12 h-12 rounded-xl overflow-hidden relative ${isPending ? 'grayscale opacity-80' : ''}`}>
                    <Image src={image} alt={title} fill className="object-cover" />
                </div>
                <div>
                    <h3 className="font-bold text-base leading-tight text-white">{title}</h3>
                    <p className="text-xs text-[#c1ce8d] mt-1">{subtitle}</p>
                </div>
            </div>
            <div className="flex flex-col items-end">
                <span className="text-xs text-[#c1ce8d] uppercase font-bold tracking-wider">Stake</span>
                <span className="text-primary font-bold text-lg">{stake}</span>
            </div>
        </div>
        {/* Progress */}
        <div className="mt-2">
            <div className="flex justify-between text-xs font-medium mb-1.5">
                <span className="text-white">Progress</span>
                <span className={isPending ? 'text-[#c1ce8d]' : 'text-primary'}>{progressLabel}</span>
            </div>
            <div className="w-full bg-black/40 rounded-full h-2">
                <div 
                    className={`h-2 rounded-full ${isPending ? 'bg-white/20' : 'bg-primary shadow-[0_0_8px_rgba(204,255,0,0.4)]'}`}
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    </div>
);

// Badge Component
const Badge = ({
    icon: Icon,
    name,
    gradient,
    iconColor,
    isLocked = false
}: {
    icon?: React.ElementType;
    name: string;
    gradient?: string;
    iconColor?: string;
    isLocked?: boolean;
}) => (
    <div className={`flex flex-col items-center gap-2 min-w-[80px] ${isLocked ? 'opacity-50 grayscale' : ''}`}>
        {isLocked ? (
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center">
                <Lock className="w-6 h-6 text-white/30" />
            </div>
        ) : (
            <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${gradient} p-0.5`}>
                <div className="w-full h-full bg-[#0a0d06] rounded-full flex items-center justify-center border-4 border-transparent">
                    {Icon && <Icon className={`w-7 h-7 ${iconColor}`} />}
                </div>
            </div>
        )}
        <span className="text-xs font-medium text-center text-white">{name}</span>
    </div>
);

// Settings Menu Item
const SettingsMenuItem = ({
    icon: Icon,
    label
}: {
    icon: React.ElementType;
    label: string;
}) => (
    <button className="flex items-center justify-between w-full p-4 bg-[#1a1f10] hover:bg-white/5 rounded-2xl border border-white/5 transition-colors group">
        <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#c1ce8d] group-hover:text-white group-hover:bg-white/10 transition-colors">
                <Icon className="w-4 h-4" />
            </div>
            <span className="font-medium text-white">{label}</span>
        </div>
        <ChevronRight className="w-5 h-5 text-[#c1ce8d]" />
    </button>
);

export const MobileProfile = () => {
    const [activeTab, setActiveTab] = useState("Active");
    const tabs = ["Active", "Completed", "Created"];

    return (
        <div className="relative bg-[#0a0d06] min-h-screen pb-24">
            {/* Top App Bar */}
            <div className="sticky top-0 z-40 bg-[#0a0d06]/80 backdrop-blur-md w-full border-b border-white/5">
                <div className="flex items-center p-4 justify-between h-16">
                    <div className="w-12" />
                    <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center">Profile</h2>
                    <div className="flex w-12 items-center justify-end">
                        <button className="flex items-center justify-center text-white hover:text-primary transition-colors">
                            <Settings className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Profile Header */}
            <div className="flex flex-col items-center pt-6 px-4">
                <div className="relative group cursor-pointer">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-[#414922] rounded-full opacity-75 group-hover:opacity-100 blur transition duration-200" />
                    <div className="relative w-28 h-28 rounded-full border-4 border-[#0a0d06] overflow-hidden">
                        <Image
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2qc0AWwr2PhX-TCBfCGsdf6Q8LFBB4xBNV4kUq-BsNkuuOasrj6iE4Rrab6Ea0NKu6dycdZ0_ZHy8xzfNKoArV7L0zX1t14rOPVM9oq4LrIvXph4o4T1uprbkTCw4DJl4BDe6bhgzGdKa5HaHb6R6mzwGSVwGqr3j8JvjVFrGjoeWsBYbDt0GEO4ELGwpb3zAEqxi0VKJ8Zdel9YO3_i5kIOB3fwgWELV1owDYTDNqezSG8gw2UtiKO5I7K7D2nHFRXaeZ2ktAw"
                            alt="User avatar"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="absolute bottom-1 right-1 bg-primary text-[#0a0d06] rounded-full p-1 border-2 border-[#0a0d06] flex items-center justify-center">
                        <Pencil className="w-4 h-4" />
                    </div>
                </div>
                <div className="flex flex-col items-center mt-4 gap-2">
                    <h1 className="text-2xl font-bold tracking-tight text-white">@CryptoFitUser</h1>
                    <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full pl-4 pr-3 py-1.5 transition-all active:scale-95 group">
                        <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
                        <span className="text-[#c1ce8d] text-sm font-medium font-mono">0x1234...5678</span>
                        <Copy className="w-4 h-4 text-[#c1ce8d] group-hover:text-white ml-1" />
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3 px-4 mt-8">
                <div className="flex flex-col gap-1 items-center justify-center rounded-xl p-4 bg-[#414922]/50 border border-white/5 backdrop-blur-sm">
                    <p className="text-[#c1ce8d] text-xs font-medium uppercase tracking-wider">Wins</p>
                    <p className="text-white text-2xl font-bold">42</p>
                </div>
                <div className="flex flex-col gap-1 items-center justify-center rounded-xl p-4 bg-[#414922]/80 border border-primary/20 shadow-[0_0_15px_rgba(204,255,0,0.1)]">
                    <p className="text-primary text-xs font-medium uppercase tracking-wider">Win Rate</p>
                    <p className="text-white text-2xl font-bold">78%</p>
                </div>
                <div className="flex flex-col gap-1 items-center justify-center rounded-xl p-4 bg-[#414922]/50 border border-white/5 backdrop-blur-sm">
                    <p className="text-[#c1ce8d] text-xs font-medium uppercase tracking-wider">Volume</p>
                    <p className="text-white text-xl font-bold">12.5 <span className="text-sm font-medium">ETH</span></p>
                </div>
            </div>

            {/* My Challenges Section */}
            <div className="mt-10">
                <div className="px-4 mb-2 flex justify-between items-end">
                    <h2 className="text-xl font-bold tracking-tight text-white">My Challenges</h2>
                    <button className="text-primary text-sm font-semibold hover:underline">View All</button>
                </div>
                
                {/* Tabs */}
                <div className="px-4 border-b border-white/10">
                    <div className="flex space-x-6">
                        {tabs.map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`relative pb-3 font-medium text-sm transition-colors ${
                                    activeTab === tab ? 'text-white' : 'text-[#c1ce8d] hover:text-white'
                                }`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full shadow-[0_0_10px_rgba(204,255,0,0.5)]" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Challenge Cards */}
                <div className="flex flex-col gap-4 px-4 mt-6">
                    <ChallengeCard
                        title="10k Steps Daily"
                        subtitle="Ends in 22h 14m"
                        stake="50 USDC"
                        image="https://lh3.googleusercontent.com/aida-public/AB6AXuAA_eqJydPVWDgAgiVjUVjJ_1kH6rg7dWaA6l6QnIgyYSWPzX0FVPTS5dUxIHchMbrabd8EvVkk2rp-nDObZutwQVAnPbaDkzG5pQ6jSLrHYkZKStcD0yppw_bF-WK2g0sqkLwVJ1Du8tJNNEIjRBDLlUJYpEgnmo-OXUlPeMLT2SMD91HuXH8YqWwLtPNZPse2eLIYAEqJ7MfsMST1Q768spBKAizpsj1OwzVml7-mDCOclCGJeRQ4-TzwFF5Df7eCa15yCJ5c9w"
                        progress={84}
                        progressLabel="8,432 / 10,000"
                    />
                    <ChallengeCard
                        title="30 Day HIIT"
                        subtitle="Day 12 of 30"
                        stake="0.2 ETH"
                        image="https://lh3.googleusercontent.com/aida-public/AB6AXuCLEgVJ9qYhNulS4395tmNDRzLrrCiTpD4Y0420WIyNR6A4Y-_7MTPPhVVba-rR0sJF4rb8LfnJ7lukE_jqrW5ubt1A4OhwnvwXYGDd4dGT4ARGHY17GiGd-LkfxrmpM2YF9EVbeveEpV3RerMNwlWlBLvU-i7ZII7vN89yssTSTSUs-tNbBKqht8iaehFT_TLzWzBOYwDPy-HWO55zzBcgJq3P8BM5gXgAIbZQ2yuey1MnFdjP-_XSMIZAO-mUXO5FAY9KxaRTyg"
                        progress={40}
                        progressLabel="Pending Verification"
                        isPending
                    />
                </div>
            </div>

            {/* Badges Section */}
            <div className="mt-10">
                <h2 className="px-4 text-xl font-bold tracking-tight text-white mb-4">Badges</h2>
                <div className="flex overflow-x-auto gap-4 px-4 pb-4 scrollbar-hide">
                    <Badge 
                        icon={Flame} 
                        name="10 Streak" 
                        gradient="from-yellow-400 to-orange-600" 
                        iconColor="text-yellow-500"
                    />
                    <Badge 
                        icon={Rocket} 
                        name="Early" 
                        gradient="from-primary to-green-600" 
                        iconColor="text-primary"
                    />
                    <Badge 
                        icon={Gem} 
                        name="Whale" 
                        gradient="from-purple-400 to-blue-600" 
                        iconColor="text-purple-400"
                    />
                    <Badge name="Locked" isLocked />
                </div>
            </div>

            {/* App Settings Menu */}
            <div className="mt-6 px-4">
                <h2 className="text-xl font-bold tracking-tight text-white mb-4">App Settings</h2>
                <div className="flex flex-col gap-2">
                    <SettingsMenuItem icon={SlidersHorizontal} label="Preferences" />
                    <SettingsMenuItem icon={Shield} label="Security & Privacy" />
                    <SettingsMenuItem icon={HelpCircle} label="Support" />
                </div>
            </div>

            {/* Footer */}
            <div className="mt-12 mb-8 px-4 flex flex-col items-center gap-6">
                <div className="flex items-center gap-2 text-xs font-medium text-[#c1ce8d] bg-black/20 px-3 py-1 rounded-full">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    System Online v2.4.0
                </div>
                <button className="w-full py-4 rounded-full border border-red-500/30 text-red-500 font-bold hover:bg-red-500/10 active:bg-red-500/20 transition-colors flex items-center justify-center gap-2">
                    <LogOut className="w-5 h-5" />
                    Disconnect Wallet
                </button>
            </div>
        </div>
    );
};
