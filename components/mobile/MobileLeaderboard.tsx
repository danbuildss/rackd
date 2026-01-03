"use client";

import { ArrowLeft, Crown } from "lucide-react";
import Image from "next/image";
import { useState, useRef, UIEvent, ReactNode } from "react";
import { motion, useInView } from "framer-motion";

const TIME_FILTERS = ["Weekly", "Monthly", "All Time"];

// Podium User Type
interface PodiumUser {
    rank: number;
    username: string;
    avatar: string;
    earnings: string;
    wins: number;
}

// List User Type
interface ListUser {
    rank: number;
    username: string;
    avatar: string;
    earnings: string;
    wins: number;
}

// Podium data
const PODIUM_USERS: PodiumUser[] = [
    {
        rank: 2,
        username: "@sarah_fit",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCU1k2ns5-5h2bXy3ddtx0DcIvHoMc1bQtMPp9Xocl8O-Sxt3Lt2SM21yjyv3FZcBeh4qmt3RNvCI1Jk09ElI6yVVbNuIimtWg6LIc7WfRphib-P-QLlfAtTOgCFb28AHy_INDVDkKECntFKHgPbFfaDGE0sJKR0OGZIaJy8ET_AgU1JNVc_qAwzVqgaZf-PO-oK-UmVsJOCc88R6PMVkA3CPmBxuB3U0iUW5r30N8lMISC85g96T7iAAgUld7HPxWTPLGIeto44Q",
        earnings: "$4,250",
        wins: 84
    },
    {
        rank: 1,
        username: "@beast_mode",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOsqs7HwQQGMIcl2KZ7tbmUC2aaZXMufhrvnkmzFCIsgcr5AXMi-llPQdQZZ0iTIWd0-LuJjr9-n5Tp-76_QTx5BJSgP_CqjUc6K1ZuNgb0z2kZCN_tfNQzYAK6ddmh40U6IgQcORPS7YamnZ17OWJwWjqfgP8-SZOtROKmdApQPfCkMd2_t4JGWmle7mvwOhmYkfiuDGTIB1WP8zZleWIizVPC7gjDF2z8-XXyGipQcQhKeOsMhx4pu5lVXy84aEgnmPWbWbtcQ",
        earnings: "$8,400",
        wins: 142
    },
    {
        rank: 3,
        username: "@iron_will",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAcsCQ6NrlSxRQTD4Pr5zI8IqO4psRn96K0V5f-D9Us7sue-Q-S7xJ7f0lyBL_4ZUeH4ghdr74WkiCiECDADgoX2HpA45uy41Fwm83pttGucsUwSG1J2kl0PidYicslQpz6DiJ2mc5cto0ex_b-Sa-g7JcgqVZGARKBjTG92n_EcQkSXd0GSzPRrLab1CZPHtb70RIEUeBRcwU4y4fc5fkP97lR-SVwXtcXdOF6AO4fWnoh0UiZ_Is3Y9FOnGIYXrgPa6bPiBqzmg",
        earnings: "$2,900",
        wins: 65
    }
];

// Sample usernames for generating mock data
const USERNAMES = [
    "jess_runs", "kyle_gym", "max_power", "lisa_lifts", "dave_gains",
    "fit_queen", "gym_rat", "iron_man", "power_jane", "muscle_mike",
    "cardio_king", "flex_master", "run_champ", "lift_lord", "sweat_pro",
    "beast_jane", "gains_guru", "fit_ninja", "gym_boss", "iron_lady",
    "power_pete", "muscle_mary", "cardio_queen", "flex_fred", "run_ruby",
    "lift_luke", "sweat_sara", "beast_bob", "gains_gina", "fit_frank",
    "gym_grace", "iron_ivan", "power_paula", "muscle_matt", "cardio_carl",
    "flex_fiona", "run_rick", "lift_lena", "sweat_steve", "beast_bella",
    "gains_gary", "fit_felicia", "gym_george", "iron_iris", "power_paul",
    "muscle_mia", "cardio_chris", "flex_faye", "run_rosa", "lift_leo"
];

const AVATAR_URLS = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCLVTbHz8jgotzg7UByCD-zCjpYqDR3WV_WP44HiYEQ9Y1jEBA8OEVV84VYkxjuW1lYEH8Sa7w-bL8_OaMY3VCuYXmwX0Ygrt-5OeByRrKI5SGFuCQxdVwCB8gXU8z6OKq1cby_-aucd5V1mNJB3jcyBo6SI7S0wcNgKzW4Tk0cDLJLDqj7r_3k5YlB6us2CEtBp6e8-BkmTvCyL_Gdu2Rys8A4iPfPRZgZrs-wJYCTOu_8J-BjAwcxMg_v1XFa_OKxyLm4BOr6ow",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC3NOofe9CAh-auNwZ672g64EID5uphTjmK5A5z9rR90a32yqAj8j7OT9OIdghqq3AV1tXlLyzd6hZ0z7y-q-K-KSbeTW3swVwppqhPpRXYGcUH7pLLVfo-e2oTGwvNTihRYUPEIB0g8FTZP0_Ic5OoFfIygQVZzEcoVasHrSTAy9oChF6K4Zrb52MRQzVcxJq74BNqlO9HM1Nq7ExeiwQQOUni_j-1vYGBWYoG4HK7sMI9XDudBRt3EPd2Li29r6cFX08I-z6xsA",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDs0_HkPnZ9aXPflTN5ADXJr94o2UesZay8UWTN7_rQwW5XM82cOKtCAscueyH58hJsgaWli9OC4GIc7vyrKUfhplkHg_agolCWhz1uUesLOBO7Vm8cKJCcsA_0k8umGHCS81Rd33iNDm7ys1w7eVC8gRIavZrCyHvaFXuhqdaUSB9_EhEwl0Z36ki5BC6aLcNBw9Dz3GgsQoXelHndbGW_1YkqUr00uecHBmnt0Gw6i0Eh79DEHF-zM8B54gHuRY4v-sSYr9BjvA",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC2T6NCNiiyBYAC6Bg8GBaXpuPGz98ccduW5NVRHVpPXoWpz7APtwFXB6SbMHcz1kGvq9O8L-t0crinrQrolziwfzrKcAtuOeyofVn8vncZxGFHxOc0kJPlG0aZsS_WwYT2-_-WcawQ1lEUXSWr09yzyXKa0lMlpF5cL2TEKBkDakr6tpq0a39LP00jopLU0YYEq0nPTMkb60hZe4D7mKgS1m476La5uWDEwZ2xVomnAYonSb5vlJILRi6vaps9c9SfX9AQuMvQQw",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDPMZpF0Klt2_-C3Dq8XGe_3Grs5Ia_9RUiZYPfnJm3YbJOQZdTnArSLMtJN7rZQk3RhoJUo20EOZardpUmVAaT1pWY1-YaZ3UfrYqNEgLph1ZHushxdOzj2s7E8X5zrihmFnTMzfR0QolBM_hXNa3YCuZSlcykJ33-Yo0NWTbSmip8yAt2M2Fq4APjVCj7D_uw2rav3M8GZ5mYLMyglzJFqxMgVMeHaxhDZJuQRYJLSslc20Swp3ZCVa1NKH6TGITsmEO-YZowwA"
];

// Generate 50 mock users for the leaderboard list
const generateListUsers = (): ListUser[] => {
    const users: ListUser[] = [];
    for (let i = 0; i < 50; i++) {
        const rank = i + 4; // Start from rank 4 (after podium)
        const baseEarnings = 1850 - (i * 30); // Decreasing earnings
        const baseWins = 48 - Math.floor(i * 0.8); // Decreasing wins
        users.push({
            rank,
            username: `@${USERNAMES[i % USERNAMES.length]}${i >= USERNAMES.length ? Math.floor(i / USERNAMES.length) : ''}`,
            avatar: AVATAR_URLS[i % AVATAR_URLS.length],
            earnings: `$${Math.max(baseEarnings, 50).toLocaleString()}`,
            wins: Math.max(baseWins, 1)
        });
    }
    return users;
};

// Leaderboard list data - 50 mock users
const LIST_USERS: ListUser[] = generateListUsers();

// Current user data
const CURRENT_USER = {
    rank: 42,
    username: "@you (Me)",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBOCeRE6jbiZMeNEq5Fm3bJ2wjarOmAUEGM5xwXxNn_7amZY8IMhp7QjFUy2N-QfQ56VqYuTVTiQwk6RzGHl9C4JU5yZCBABTDHyqBBVjczl0nI0vpUT6ah8z4U-YLdD3hX9yVXoz_V1N0YWTr0LU8pgEfcvt3joTkGq0XPUXxjbbVoXs78a4QSh2LxfZLqCSFH_hGFDcvhDnsOjoh5r9UAZZ9mF5TAkN6h69fq2qpeI04am26ygnNPVcqVgRAiXl2pNO4lSgzuw",
    earnings: "$420",
    wins: 12
};

// Animated Item Component for smooth scroll animations
interface AnimatedItemProps {
    children: ReactNode;
    delay?: number;
    index: number;
}

const AnimatedItem: React.FC<AnimatedItemProps> = ({ children, delay = 0, index }) => {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { amount: 0.5, once: false });
    return (
        <motion.div
            ref={ref}
            data-index={index}
            initial={{ scale: 0.7, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.2, delay }}
        >
            {children}
        </motion.div>
    );
};

// Podium Item Component
const PodiumItem = ({ user, position }: { user: PodiumUser; position: 'left' | 'center' | 'right' }) => {
    const isFirst = user.rank === 1;
    const isSecond = user.rank === 2;
    const isThird = user.rank === 3;

    const ringColor = isFirst ? 'from-primary via-primary to-transparent' : isSecond ? 'from-[#C0C0C0] to-transparent' : 'from-[#cd7f32] to-transparent';
    const textColor = isFirst ? 'text-primary' : isSecond ? 'text-[#C0C0C0]' : 'text-[#cd7f32]';
    const badgeStyle = isFirst 
        ? 'bg-primary text-[#0a0d06] shadow-[0_0_15px_rgba(204,255,0,0.5)]' 
        : isSecond 
            ? 'bg-[#C0C0C0] text-[#0a0d06]' 
            : 'bg-[#cd7f32] text-[#0a0d06]';
    const avatarSize = isFirst ? 'size-24' : 'size-[72px]';
    const podiumHeight = isFirst ? 'h-24' : isSecond ? 'h-16' : 'h-12';
    const podiumGlow = isFirst ? 'shadow-[0_-5px_20px_-5px_rgba(204,255,0,0.1)]' : '';
    const badgePosition = '-bottom-1 -right-1';

    return (
        <div className={`flex flex-col items-center w-1/3 ${!isFirst ? 'mb-4' : ''} relative ${isFirst ? 'z-10' : ''}`}>
            <div className="relative mb-3">
                {/* Crown for #1 */}
                {isFirst && (
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-20">
                        <Crown className="w-8 h-8 text-primary drop-shadow-[0_0_10px_rgba(204,255,0,0.6)]" fill="currentColor" />
                    </div>
                )}
                
                {/* Rank Badge - consistent positioning for all */}
                <div className={`absolute ${badgePosition} z-10 ${badgeStyle} ${isFirst ? 'size-8' : 'size-7'} flex items-center justify-center rounded-full ${isFirst ? 'text-sm' : 'text-xs'} font-bold shadow-md`}>
                    {user.rank}
                </div>
                
                {/* Avatar Ring - no borders, just gradient ring */}
                <div className={`${avatarSize} rounded-full p-[3px] bg-gradient-to-b ${ringColor} ${isFirst ? 'glow-primary' : ''}`}>
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0a0d06]">
                        <Image
                            src={user.avatar}
                            alt={user.username}
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
            
            {/* User Info */}
            <div className="text-center">
                <p className={`text-white ${isFirst ? 'text-base' : 'text-sm'} font-bold truncate ${isFirst ? 'w-28' : 'w-24'} mx-auto`}>{user.username}</p>
                <p className={`${textColor} ${isFirst ? 'text-sm' : 'text-xs'} ${isFirst ? 'font-bold' : 'font-medium'} mt-1`}>{user.earnings}</p>
                <p className="text-gray-500 text-[10px] mt-0.5">{user.wins} Wins</p>
            </div>
            
            {/* Podium Base - More visible with better contrast */}
            <div className={`w-full ${podiumHeight} mt-4 rounded-t-lg flex items-end justify-center pb-2 relative overflow-hidden ${podiumGlow}`}
                style={{
                    background: isFirst 
                        ? 'linear-gradient(180deg, rgba(204,255,0,0.3) 0%, rgba(204,255,0,0.15) 50%, rgba(204,255,0,0.05) 100%)'
                        : isSecond 
                            ? 'linear-gradient(180deg, rgba(192,192,192,0.3) 0%, rgba(192,192,192,0.15) 50%, rgba(192,192,192,0.05) 100%)'
                            : 'linear-gradient(180deg, rgba(205,127,50,0.3) 0%, rgba(205,127,50,0.15) 50%, rgba(205,127,50,0.05) 100%)',
                    borderTop: isFirst 
                        ? '2px solid rgba(204,255,0,0.5)' 
                        : isSecond 
                            ? '2px solid rgba(192,192,192,0.5)' 
                            : '2px solid rgba(205,127,50,0.5)'
                }}
            >
                {isFirst && <div className="size-16 bg-primary/30 blur-2xl absolute bottom-0 left-1/2 -translate-x-1/2" />}
            </div>
        </div>
    );
};

// List Item Component
const LeaderboardListItem = ({ user }: { user: ListUser }) => (
    <div className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 transition-colors group">
        <div className="flex items-center justify-center size-8 shrink-0 text-gray-500 font-bold">
            {user.rank}
        </div>
        <div className="relative shrink-0 size-12">
            <Image
                src={user.avatar}
                alt={user.username}
                fill
                className="rounded-full object-cover ring-2 ring-transparent group-hover:ring-primary/30 transition-all"
            />
        </div>
        <div className="flex flex-col flex-1 min-w-0">
            <p className="text-white text-sm font-bold truncate">{user.username}</p>
            <p className="text-gray-500 text-xs">{user.wins} Wins</p>
        </div>
        <div className="shrink-0 text-right">
            <p className="text-primary text-base font-bold">{user.earnings}</p>
        </div>
    </div>
);

export const MobileLeaderboard = () => {
    const [activeFilter, setActiveFilter] = useState("Weekly");
    const listRef = useRef<HTMLDivElement>(null);
    const [topGradientOpacity, setTopGradientOpacity] = useState<number>(0);
    const [bottomGradientOpacity, setBottomGradientOpacity] = useState<number>(1);

    const handleScroll = (e: UIEvent<HTMLDivElement>) => {
        const { scrollTop, scrollHeight, clientHeight } = e.target as HTMLDivElement;
        setTopGradientOpacity(Math.min(scrollTop / 50, 1));
        const bottomDistance = scrollHeight - (scrollTop + clientHeight);
        setBottomGradientOpacity(scrollHeight <= clientHeight ? 0 : Math.min(bottomDistance / 50, 1));
    };

    return (
        <div className="relative flex h-screen w-full flex-col overflow-hidden bg-[#0a0d06]">
            {/* Header */}
            <header className="sticky top-0 z-30 flex items-center justify-between p-4 pt-6 pb-2 bg-[#0a0d06]/95 backdrop-blur-md">
                <button className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#1a1f10] text-white transition active:scale-95">
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-white text-xl font-bold leading-tight tracking-tight flex-1 text-center pr-10 uppercase">
                    Leaderboard
                </h2>
            </header>

            {/* Time Filters */}
            <div className="w-full px-4 pt-2 pb-6 z-20">
                <div className="flex gap-1 p-1 bg-[#1a1f10] rounded-full border border-white/5">
                    {TIME_FILTERS.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`flex-1 h-9 flex items-center justify-center rounded-full transition-all ${
                                activeFilter === filter
                                    ? 'bg-primary text-[#0a0d06] shadow-lg shadow-primary/20'
                                    : 'hover:bg-white/5 text-gray-400'
                            }`}
                        >
                            <p className="text-xs font-bold uppercase tracking-wide">{filter}</p>
                        </button>
                    ))}
                </div>
            </div>

            {/* Podium Section */}
            <div className="relative flex items-end justify-center px-4 pt-6 pb-12 w-full gap-2 z-10">
                <PodiumItem user={PODIUM_USERS[0]} position="left" />
                <PodiumItem user={PODIUM_USERS[1]} position="center" />
                <PodiumItem user={PODIUM_USERS[2]} position="right" />
                
                {/* Podium Floor Decoration */}
                <div className="absolute bottom-12 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>

            {/* List Section with Animated Scroll */}
            <div className="flex-1 bg-[#1a1f10] rounded-t-[2.5rem] relative overflow-hidden min-h-0">
                {/* Decorative top highlight */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-white/10 rounded-full mt-3 z-10" />
                
                {/* Top Gradient */}
                <div
                    className="absolute top-0 left-0 right-0 h-12.5 bg-linear-to-b from-[#1a1f10] to-transparent pointer-events-none transition-opacity duration-300 ease z-10"
                    style={{ opacity: topGradientOpacity }}
                />
                
                <div 
                    ref={listRef}
                    className="px-4 pb-40 pt-8 flex flex-col gap-1 overflow-y-auto h-full scrollbar-hide"
                    onScroll={handleScroll}
                    style={{ scrollbarWidth: 'none' }}
                >
                    {LIST_USERS.map((user, index) => (
                        <AnimatedItem key={user.rank} index={index} delay={0.05}>
                            <LeaderboardListItem user={user} />
                        </AnimatedItem>
                    ))}
                </div>
                
                {/* Bottom Gradient */}
                <div
                    className="absolute bottom-0 left-0 right-0 h-25 bg-linear-to-t from-[#1a1f10] to-transparent pointer-events-none transition-opacity duration-300 ease z-10"
                    style={{ opacity: bottomGradientOpacity }}
                />
            </div>

            {/* Sticky User Rank Card */}
            <div className="fixed bottom-24 left-4 right-4 z-40">
                <div className="flex items-center gap-3 p-3 pl-4 rounded-full bg-[#1a1f10]/95 backdrop-blur-xl border border-primary/40 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
                    <div className="flex items-center justify-center size-8 shrink-0 text-primary font-black text-lg">
                        {CURRENT_USER.rank}
                    </div>
                    <div className="relative shrink-0 size-10">
                        <Image
                            src={CURRENT_USER.avatar}
                            alt={CURRENT_USER.username}
                            fill
                            className="rounded-full object-cover border-2 border-primary"
                        />
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                        <p className="text-white text-sm font-bold truncate">{CURRENT_USER.username}</p>
                        <p className="text-gray-400 text-xs">{CURRENT_USER.wins} Wins</p>
                    </div>
                    <div className="shrink-0 text-right pr-2">
                        <p className="text-primary text-base font-bold">{CURRENT_USER.earnings}</p>
                    </div>
                </div>
            </div>

            {/* Glow effect style */}
            <style jsx>{`
                .glow-primary {
                    box-shadow: 0 0 25px -5px rgba(204, 255, 0, 0.4);
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
            `}</style>
        </div>
    );
};
