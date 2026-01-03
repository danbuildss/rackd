"use client";

import Link from "next/link";
import { 
    Trophy, 
    Handshake, 
    HeartCrack, 
    Wallet, 
    Filter, 
    CheckCircle, 
    Copy, 
    ExternalLink, 
    AlertTriangle,
    Target,
    X
} from "lucide-react";
import { useState } from "react";

// Activity Item Types
type ActivityType = 'win' | 'bet' | 'loss' | 'deposit';

interface ActivityItem {
    id: string;
    type: ActivityType;
    title: string;
    subtitle: string;
    amount: string;
    time: string;
    isPositive?: boolean;
    details?: {
        status?: string;
        txHash?: string;
        failReason?: string;
    };
}

// Activity data
const ACTIVITY_DATA: { section: string; items: ActivityItem[] }[] = [
    {
        section: "Today",
        items: [
            {
                id: "1",
                type: "win",
                title: "Morning 5k Challenge",
                subtitle: "Challenge Verified",
                amount: "+$20.00",
                time: "9:41 AM",
                isPositive: true,
                details: {
                    status: "Paid Out",
                    txHash: "0x71C...9a23"
                }
            },
            {
                id: "2",
                type: "bet",
                title: "Push-up Contest",
                subtitle: "Bet Placed",
                amount: "-$10.00",
                time: "8:30 AM",
                isPositive: false
            }
        ]
    },
    {
        section: "Yesterday",
        items: [
            {
                id: "3",
                type: "loss",
                title: "Daily Yoga Streak",
                subtitle: "Challenge Failed",
                amount: "-$50.00",
                time: "6:00 PM",
                isPositive: false,
                details: {
                    failReason: "You didn't upload your proof in time."
                }
            }
        ]
    },
    {
        section: "This Week",
        items: [
            {
                id: "4",
                type: "deposit",
                title: "Deposit",
                subtitle: "Top up from Wallet",
                amount: "+$100.00",
                time: "Mon • 2:15 PM",
                isPositive: true
            }
        ]
    }
];

// Icon mapping
const getActivityIcon = (type: ActivityType) => {
    switch (type) {
        case 'win':
            return Trophy;
        case 'bet':
            return Handshake;
        case 'loss':
            return HeartCrack;
        case 'deposit':
            return Wallet;
        default:
            return Target;
    }
};

// Icon style mapping
const getIconStyle = (type: ActivityType) => {
    switch (type) {
        case 'win':
            return 'bg-primary text-[#0a0d06] shadow-[0_0_15px_rgba(204,255,0,0.3)]';
        case 'bet':
            return 'bg-[#1a1f10] border-4 border-[#0a0d06] text-[#c1ce8d]';
        case 'loss':
            return 'bg-red-500/20 border-4 border-[#0a0d06] text-red-500';
        case 'deposit':
            return 'bg-[#1a1f10] border-4 border-[#0a0d06] text-[#c1ce8d]';
        default:
            return 'bg-[#1a1f10] border-4 border-[#0a0d06] text-[#c1ce8d]';
    }
};

// Activity Item Component
const ActivityItemCard = ({ item, isFirst = false }: { item: ActivityItem; isFirst?: boolean }) => {
    const [isOpen, setIsOpen] = useState(item.id === "1"); // First item open by default
    const Icon = getActivityIcon(item.type);
    const iconStyle = getIconStyle(item.type);

    const amountColor = item.type === 'loss' ? 'text-red-500' : item.isPositive ? 'text-primary' : 'text-[#c1ce8d]';

    return (
        <div className="group relative flex gap-3 px-4">
            {/* Timeline */}
            <div className="flex flex-col items-center pt-1">
                {isFirst && <div className="h-2 w-0.5 bg-transparent" />}
                {!isFirst && <div className="absolute top-0 bottom-0 w-0.5 bg-white/10" />}
                <div className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${iconStyle}`}>
                    <Icon className="w-5 h-5" fill={item.type === 'win' ? 'currentColor' : 'none'} />
                </div>
                <div className="h-full w-0.5 bg-white/10 -mt-2 pt-2" />
            </div>

            {/* Content */}
            <div className="flex-1 pb-8 pt-1">
                <div 
                    className="cursor-pointer select-none transition-opacity active:opacity-70"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-col">
                            <h3 className="text-base font-bold leading-tight text-white">{item.title}</h3>
                            <p className="text-sm text-[#8a9a5c] mt-0.5">{item.subtitle}</p>
                        </div>
                        <div className="flex flex-col items-end">
                            <p className={`text-base font-bold tracking-tight ${amountColor}`}>{item.amount}</p>
                            <p className="text-xs text-[#5a6644] mt-0.5">{item.time}</p>
                        </div>
                    </div>
                </div>

                {/* Expanded Details */}
                {isOpen && item.details && (
                    <div className="mt-4 overflow-hidden rounded-xl bg-white/5 p-4 border border-white/5 animate-in slide-in-from-top-2 duration-300">
                        <div className="flex flex-col gap-3">
                            {item.details.status && (
                                <>
                                    <div className="flex justify-between items-center pb-3 border-b border-white/5">
                                        <span className="text-xs text-[#8a9a5c] font-medium">Status</span>
                                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/20 px-2 py-0.5 text-xs font-bold text-primary">
                                            <CheckCircle className="w-3.5 h-3.5" />
                                            {item.details.status}
                                        </span>
                                    </div>
                                    {item.details.txHash && (
                                        <div>
                                            <p className="text-xs text-[#8a9a5c] font-medium mb-1">Transaction Hash</p>
                                            <div className="flex items-center gap-2 group/hash cursor-pointer">
                                                <code className="font-mono text-xs text-[#c1ce8d]">{item.details.txHash}</code>
                                                <Copy className="w-3.5 h-3.5 text-[#5a6644] group-hover/hash:text-primary transition-colors" />
                                            </div>
                                        </div>
                                    )}
                                    <button className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors">
                                        View on Explorer
                                        <ExternalLink className="w-3.5 h-3.5" />
                                    </button>
                                </>
                            )}
                            {item.details.failReason && (
                                <>
                                    <div className="flex items-center gap-2 text-red-500 text-xs font-bold uppercase tracking-wide">
                                        <AlertTriangle className="w-4 h-4" />
                                        Missed Verification
                                    </div>
                                    <p className="text-xs text-[#8a9a5c]">{item.details.failReason}</p>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Empty State Component
const EmptyState = () => (
    <div className="mx-4 mt-8 flex flex-col items-center justify-center rounded-2xl bg-white/5 border-2 border-dashed border-white/10 p-8 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#1a1f10]">
            <Target className="w-8 h-8 text-[#5a6644]" />
        </div>
        <h3 className="text-lg font-bold text-white">No more history</h3>
        <p className="mt-2 max-w-[200px] text-sm text-[#8a9a5c]">
            Place more bets to fill up your activity feed.
        </p>
        <Link 
            href="/" 
            className="mt-6 w-full max-w-[180px] rounded-full bg-primary px-6 py-3 text-sm font-bold text-[#0a0d06] transition-transform active:scale-95 shadow-[0_0_20px_rgba(204,255,0,0.2)] text-center"
        >
            Start Betting
        </Link>
    </div>
);

export const MobileActivity = () => {
    const [showFilterSheet, setShowFilterSheet] = useState(false);
    const [activeFilters, setActiveFilters] = useState<ActivityType[]>([]);

    const filteredData = activeFilters.length === 0 
        ? ACTIVITY_DATA 
        : ACTIVITY_DATA.map(section => ({
            ...section,
            items: section.items.filter(item => activeFilters.includes(item.type))
        })).filter(section => section.items.length > 0);

    return (
        <div className="relative mx-auto w-full bg-[#0a0d06] min-h-screen flex flex-col pb-24">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-gradient-to-b from-[#1a1f10]/90 to-[#0a0d06]/80 backdrop-blur-xl px-4 py-3 border-b border-white/5">
                <div className="flex items-center justify-between">
                    <h1 className="text-xl font-bold tracking-tight text-white">Activity</h1>
                    <button 
                        onClick={() => setShowFilterSheet(true)}
                        className="group flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm pl-3 pr-4 py-1.5 hover:bg-primary hover:text-[#0a0d06] transition-colors duration-200 border border-white/10"
                    >
                        <Filter className="w-4 h-4 group-hover:text-[#0a0d06]" />
                        <span className="text-sm font-semibold group-hover:text-[#0a0d06]">
                            {activeFilters.length > 0 ? `${activeFilters.length} Active` : 'Filter'}
                        </span>
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col pt-2">
                {filteredData.map((section, sectionIdx) => (
                    <div key={section.section}>
                        {/* Section Header */}
                        <div className="px-4 pt-6 pb-2">
                            <h4 className="text-xs font-bold uppercase tracking-widest text-[#8a9a5c] opacity-80 pl-[52px]">
                                {section.section}
                            </h4>
                        </div>

                        {/* Section Items */}
                        {section.items.map((item, itemIdx) => (
                            <ActivityItemCard 
                                key={item.id} 
                                item={item} 
                                isFirst={sectionIdx === 0 && itemIdx === 0}
                            />
                        ))}
                    </div>
                ))}

                {/* Empty State */}
                <EmptyState />
            </main>

            {/* Filter Sheet */}
            {showFilterSheet && (
                <div className="fixed inset-0 z-[100] flex items-end justify-center">
                    <div 
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => setShowFilterSheet(false)}
                    />
                    <div className="relative z-10 w-full max-w-lg bg-[#1a1f10] rounded-t-3xl border-t border-[#5f6b2e] p-6 pb-10 animate-in slide-in-from-bottom duration-300">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-bold text-white">Filter Activity</h3>
                            <button 
                                onClick={() => setShowFilterSheet(false)}
                                className="p-2 rounded-full bg-white/10 active:scale-95 transition-transform"
                            >
                                <X className="w-5 h-5 text-white" />
                            </button>
                        </div>
                        <div className="flex flex-col gap-3">
                            {(['win', 'bet', 'loss', 'deposit'] as ActivityType[]).map((type) => {
                                const Icon = getActivityIcon(type);
                                const isActive = activeFilters.includes(type);
                                const labels: Record<ActivityType, string> = {
                                    win: 'Wins',
                                    bet: 'Bets Placed',
                                    loss: 'Losses',
                                    deposit: 'Deposits'
                                };
                                return (
                                    <button
                                        key={type}
                                        onClick={() => {
                                            setActiveFilters(prev => 
                                                isActive 
                                                    ? prev.filter(f => f !== type)
                                                    : [...prev, type]
                                            );
                                        }}
                                        className={`flex items-center gap-3 p-4 rounded-xl transition-all ${
                                            isActive 
                                                ? 'bg-primary text-[#0a0d06]' 
                                                : 'bg-white/5 text-white hover:bg-white/10'
                                        }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <span className="font-semibold">{labels[type]}</span>
                                        {isActive && <CheckCircle className="w-5 h-5 ml-auto" />}
                                    </button>
                                );
                            })}
                        </div>
                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setActiveFilters([])}
                                className="flex-1 py-3 rounded-xl bg-white/10 text-white font-bold active:scale-95 transition-transform"
                            >
                                Clear All
                            </button>
                            <button
                                onClick={() => setShowFilterSheet(false)}
                                className="flex-1 py-3 rounded-xl bg-primary text-[#0a0d06] font-bold active:scale-95 transition-transform"
                            >
                                Apply
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
