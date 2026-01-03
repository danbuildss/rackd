"use client";

import { cn } from "@/lib/utils";
import { Compass, Activity, Home, Trophy, User } from "lucide-react";

interface BottomNavProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
}

const NAV_ITEMS = [
    { id: 'explore', icon: Compass, label: 'Explore' },
    { id: 'activity', icon: Activity, label: 'Activity' },
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'leaderboard', icon: Trophy, label: 'Leaderboard' },
    { id: 'settings', icon: User, label: 'Profile' },
];

export const BottomNav = ({ activeTab, onTabChange }: BottomNavProps) => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0d06] border-t border-[#5f6b2e]/30 safe-area-bottom">
            <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-4">
                {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    const isHome = item.id === 'home';

                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={cn(
                                "flex flex-col items-center justify-center transition-all duration-200",
                                isHome ? "relative -mt-6" : "p-2"
                            )}
                        >
                            {isHome ? (
                                <div className={cn(
                                    "w-14 h-14 rounded-full flex items-center justify-center transition-all",
                                    isActive
                                        ? "bg-primary shadow-[0_0_20px_rgba(204,255,0,0.4)]"
                                        : "bg-[#2f3617] border border-[#5f6b2e]"
                                )}>
                                    <Icon className={cn(
                                        "w-6 h-6",
                                        isActive ? "text-[#20240f]" : "text-white"
                                    )} />
                                </div>
                            ) : (
                                <Icon className={cn(
                                    "w-6 h-6 transition-colors",
                                    isActive ? "text-primary" : "text-[#c1ce8d]"
                                )} />
                            )}
                            {!isHome && (
                                <span className={cn(
                                    "text-[10px] mt-1 transition-colors",
                                    isActive ? "text-primary font-bold" : "text-[#c1ce8d]"
                                )}>
                                    {item.label}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>
        </nav>
    );
};
