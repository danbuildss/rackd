"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const FLOW_ITEMS = [
    { user: "@danny", action: "staked", amount: "$500", target: "BENCH 225LB", result: "PENDING" },
    { user: "@sarah_lifts", action: "won", amount: "$120", target: "5K RUN < 25M", result: "HIT" },
    { user: "@pump_king", action: "lost", amount: "$50", target: "SQUAT 315LB", result: "MISS" },
    { user: "@gains_guru", action: "staked", amount: "$1000", target: "MURPH CHALLENGE", result: "PENDING" },
    { user: "@iron_addict", action: "staked", amount: "$250", target: "DEADLIFT 405LB", result: "PENDING" },
    { user: "@fit_fi", action: "won", amount: "$450", target: "MARATHON", result: "HIT" },
    { user: "@crypto_gym", action: "lost", amount: "$100", target: "100 PUSHUPS", result: "MISS" },
];

export const PumpTicker = () => {
    return (
        <div className="relative h-screen w-full overflow-hidden flex justify-center bg-background pointer-events-none select-none opacity-20 lg:opacity-30">
            {/* Gradient Masks */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-background to-transparent z-10" />
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10" />

            <div className="flex gap-8 md:gap-24">
                {/* Column 1 - Downwards */}
                <TickerColumn items={[...FLOW_ITEMS, ...FLOW_ITEMS]} direction="down" speed={40} />

                {/* Column 2 - Upwards */}
                <TickerColumn items={[...FLOW_ITEMS.reverse(), ...FLOW_ITEMS]} direction="up" speed={60} className="hidden md:flex" />

                {/* Column 3 - Downwards */}
                <TickerColumn items={[...FLOW_ITEMS, ...FLOW_ITEMS]} direction="down" speed={50} className="hidden lg:flex" />
            </div>
        </div>
    );
};

const TickerColumn = ({
    items,
    direction,
    speed,
    className
}: {
    items: typeof FLOW_ITEMS,
    direction: "up" | "down",
    speed: number,
    className?: string
}) => {
    return (
        <motion.div
            className={cn("flex flex-col gap-8", className)}
            initial={{ y: direction === "down" ? -1000 : 0 }}
            animate={{ y: direction === "down" ? 0 : -1000 }}
            transition={{
                duration: speed,
                repeat: Infinity,
                ease: "linear",
            }}
        >
            {items.map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-1 group">
                    <span className="font-mono text-xs text-muted-foreground/50">{item.user}</span>
                    <span className={cn(
                        "text-4xl md:text-6xl font-display font-bold uppercase stroke-text tracking-tighter transition-colors duration-500",
                        item.result === "HIT" ? "text-brand-cyan/20 group-hover:text-brand-cyan" :
                            item.result === "MISS" ? "text-red-500/20 group-hover:text-red-500" :
                                "text-white/10 group-hover:text-white/40"
                    )}>
                        {item.target}
                    </span>
                    <span className="font-mono text-xs text-brand-acid/50">{item.amount}</span>
                </div>
            ))}
            {items.map((item, i) => (
                <div key={`dup-${i}`} className="flex flex-col items-center gap-1 group">
                    <span className="font-mono text-xs text-muted-foreground/50">{item.user}</span>
                    <span className={cn(
                        "text-4xl md:text-6xl font-display font-bold uppercase stroke-text tracking-tighter transition-colors duration-500",
                        item.result === "HIT" ? "text-brand-cyan/20 group-hover:text-brand-cyan" :
                            item.result === "MISS" ? "text-red-500/20 group-hover:text-red-500" :
                                "text-white/10 group-hover:text-white/40"
                    )}>
                        {item.target}
                    </span>
                    <span className="font-mono text-xs text-brand-acid/50">{item.amount}</span>
                </div>
            ))}
        </motion.div>
    );
};
