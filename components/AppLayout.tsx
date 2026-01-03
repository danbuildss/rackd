"use client";

import { useState } from "react";
import { BottomNav } from "@/components/ui/BottomNav";

// Mobile Views
import { MobileHome } from "@/components/mobile/MobileHome";
import { MobileExplore } from "@/components/mobile/MobileExplore";
import { MobileActivity } from "@/components/mobile/MobileActivity";
import { MobileLeaderboard } from "@/components/mobile/MobileLeaderboard";
import { MobileSettings } from "@/components/mobile/MobileSettings";
import { MyChallenges } from "@/components/mobile/MyChallenges";

export default function AppLayout() {
    const [activeTab, setActiveTab] = useState("home");
    const [showMyChallenges, setShowMyChallenges] = useState(false);

    const handleTabChange = (tab: string) => {
        setShowMyChallenges(false);
        setActiveTab(tab);
    };

    const handleViewAllChallenges = () => {
        setShowMyChallenges(true);
    };

    const handleBackFromChallenges = () => {
        setShowMyChallenges(false);
    };

    const renderContent = () => {
        if (showMyChallenges) {
            return <MyChallenges onBack={handleBackFromChallenges} />;
        }

        switch (activeTab) {
            case 'home':
                return <MobileHome onViewAllChallenges={handleViewAllChallenges} />;
            case 'explore':
                return <MobileExplore />;
            case 'activity':
                return <MobileActivity />;
            case 'leaderboard':
                return <MobileLeaderboard />;
            case 'settings':
                return <MobileSettings />;
            default:
                return <MobileHome onViewAllChallenges={handleViewAllChallenges} />;
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0d06] text-white font-sans antialiased">
            <div className="min-h-screen pb-20">
                {renderContent()}
            </div>
            <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        </div>
    );
}