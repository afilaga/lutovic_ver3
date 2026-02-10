"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    intensity?: "low" | "medium" | "high";
}

export default function GlassCard({
    children,
    className,
    intensity = "medium",
    ...props
}: GlassCardProps) {

    const intensityMap = {
        low: "bg-white/8 backdrop-blur-xl shadow-lg",
        medium: "bg-white/12 backdrop-blur-2xl shadow-xl",
        high: "bg-white/15 backdrop-blur-3xl shadow-2xl",
    };

    return (
        <motion.div
            className={cn(
                "rounded-2xl transition-all duration-500",
                intensityMap[intensity],
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
}
