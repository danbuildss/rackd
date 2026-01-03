"use client";

import Link from "next/link";
import { MagneticButton } from "./MagneticButton";
import { Wallet } from "lucide-react";

export const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6 px-4">
            <div className="flex items-center justify-between w-full max-w-5xl px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-brand-cyan rounded-full animate-pulse shadow-[0_0_15px_#00F0FF]" />
                    <span className="text-xl font-display font-bold tracking-tighter text-white">RACKD</span>
                </div>

                {/* Links */}
                <div className="hidden md:flex items-center gap-8">
                    <NavLink href="#">FEED</NavLink>
                    <NavLink href="#">CREATE</NavLink>
                    <NavLink href="#">LEADERBOARD</NavLink>
                </div>

                {/* Wallet Action */}
                <MagneticButton variant="primary" className="px-5 py-2 text-xs border-white/10 hover:border-brand-cyan/50" strength={0.2}>
                    <span className="flex items-center gap-2">
                        <Wallet className="w-4 h-4" />
                        CONNECT
                    </span>
                </MagneticButton>
            </div>
        </nav>
    )
}

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href} className="relative text-sm font-display font-medium text-muted-foreground hover:text-white transition-colors duration-300">
        <span className="relative z-10">{children}</span>
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-cyan transition-all duration-300 group-hover:w-full" />
    </Link>
)
