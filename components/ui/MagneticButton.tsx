"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onDrag" | "onAnimationStart" | "onDragStart" | "onDragEnd"> {
    children: React.ReactNode;
    strength?: number; // How strong the pull is
    glowColor?: string;
    variant?: "primary" | "secondary" | "outline";
}

export const MagneticButton = ({
    children,
    className,
    strength = 0.5,
    glowColor = "rgba(0, 240, 255, 0.5)",
    variant = "primary",
    ...props
}: MagneticButtonProps) => {
    const ref = useRef<HTMLButtonElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring physics for the movement
    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
    const mouseX = useSpring(x, springConfig);
    const mouseY = useSpring(y, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        const { clientX, clientY } = e;
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        const { left, top, width, height } = ref.current!.getBoundingClientRect();

        // Calculate distance from center
        const centerX = left + width / 2;
        const centerY = top + height / 2;

        const distanceX = clientX - centerX;
        const distanceY = clientY - centerY;

        // Apply magnetic pull
        x.set(distanceX * strength);
        y.set(distanceY * strength);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const baseStyles = "relative px-8 py-4 text-sm font-display font-medium uppercase tracking-wider transition-colors duration-300 rounded-none group overflow-hidden cursor-pointer";

    const variants = {
        primary: "bg-transparent text-white border border-white/20 hover:border-brand-cyan/50",
        secondary: "bg-white text-black hover:bg-gray-200",
        outline: "border border-white/20 text-white hover:bg-white/5",
    };

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: mouseX, y: mouseY }}
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            <span className="relative z-10 flex items-center gap-2">
                {children}
            </span>

            {/* Background Glow Effect */}
            <motion.div
                className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                    background: `radial-gradient(circle at center, ${glowColor}, transparent 70%)`,
                }}
            />

            {/* Border Glow */}
            <div className="absolute inset-0 border border-brand-cyan/0 group-hover:border-brand-cyan/50 transition-colors duration-300" />
        </motion.button>
    );
};
