"use client";

import React, { useState, useRef, useLayoutEffect, cloneElement } from 'react';
import { Home, Compass, Activity, User, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
    id: string;
    icon: React.ReactElement<{ className?: string }>;
    label: string;
};

const NAV_ITEMS: NavItem[] = [
    { id: 'home', icon: <Home />, label: 'Home' },
    { id: 'explore', icon: <Compass />, label: 'Explore' },
    { id: 'create', icon: <Plus className="w-8 h-8" />, label: 'Create' }, // Special center button
    { id: 'activity', icon: <Activity />, label: 'Activity' },
    { id: 'profile', icon: <User />, label: 'Profile' },
];

interface LimelightNavProps {
    onTabChange: (id: string) => void;
    activeTab: string;
}

export const LimelightNav = ({ onTabChange, activeTab }: LimelightNavProps) => {
    const [isReady, setIsReady] = useState(false);
    const navItemRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const limelightRef = useRef<HTMLDivElement | null>(null);

    // Find index of active tab
    const activeIndex = NAV_ITEMS.findIndex(item => item.id === activeTab);

    useLayoutEffect(() => {
        if (NAV_ITEMS.length === 0) return;

        const limelight = limelightRef.current;
        const activeItem = navItemRefs.current[activeIndex];

        if (limelight && activeItem) {
            const newLeft = activeItem.offsetLeft + activeItem.offsetWidth / 2 - limelight.offsetWidth / 2;
            limelight.style.left = `${newLeft}px`;

            if (!isReady) {
                setTimeout(() => setIsReady(true), 50);
            }
        }
    }, [activeIndex, isReady]);

    return (
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center h-20 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 px-4 shadow-2xl safe-area-bottom w-[90%] max-w-sm justify-between">
            {NAV_ITEMS.map((item, index) => {
                const isActive = activeTab === item.id;
                const isCenter = item.id === 'create';

                return (
                    <button
                        key={item.id}
                        ref={el => { navItemRefs.current[index] = el }}
                        onClick={() => onTabChange(item.id)}
                        className={cn(
                            "relative z-20 flex flex-col items-center justify-center w-12 h-12 rounded-full transition-all duration-300",
                            isCenter ? "bg-brand-cyan text-black -translate-y-4 shadow-[0_0_20px_rgba(0,240,255,0.4)]" : "text-muted-foreground hover:text-white"
                        )}
                        aria-label={item.label}
                    >
                        {cloneElement(item.icon, {
                            className: cn(
                                "transition-all duration-300",
                                isCenter ? "w-6 h-6" : "w-5 h-5",
                                isActive && !isCenter ? "text-white scale-110" : ""
                            )
                        })}
                    </button>
                )
            })}

            {/* Limelight Indicator */}
            <div
                ref={limelightRef}
                className={cn(
                    "absolute top-0 z-10 w-12 h-1 rounded-full bg-brand-cyan shadow-[0_10px_20px_var(--color-brand-cyan)] pointer-events-none",
                    isReady ? 'transition-[left] duration-400 ease-in-out' : ''
                )}
                style={{ left: '-999px', opacity: activeTab === 'create' ? 0 : 1 }} // Hide indicator for center button
            >
                <div className="absolute left-[-50%] top-0 w-[200%] h-12 bg-gradient-to-b from-brand-cyan/20 to-transparent blur-md" />
            </div>
        </nav>
    );
};
