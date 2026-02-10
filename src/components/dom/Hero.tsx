"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { t } from "@/lib/translations";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

export default function Hero() {
    const { locale } = useStore();
    const tr = t(locale);
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((i) => (i + 1) % tr.hero.roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [tr.hero.roles.length]);

    const words = tr.hero.name.split(" ");

    return (
        <section id="hero" className="relative min-h-screen w-full flex items-center overflow-hidden">
            {/* Subtle gradient for readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40 pointer-events-none" />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 py-32 md:py-0">
                <GlassCard intensity="high" className="p-8 md:p-12 lg:p-16">
                    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
                        {/* Left column */}
                        <div>
                            {/* Tag */}
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-white/60 text-xs md:text-sm tracking-[0.2em] uppercase font-medium mb-8"
                            >
                                {tr.hero.tag}
                            </motion.p>

                            {/* Name — word-by-word */}
                            <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] mb-6 text-white">
                                {words.map((word, i) => (
                                    <motion.span
                                        key={word}
                                        initial={{ opacity: 0, y: 40 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
                                        className="inline-block mr-[0.25em]"
                                    >
                                        {word}
                                    </motion.span>
                                ))}
                            </h1>

                            {/* Role rotation */}
                            <div className="h-8 mb-10 overflow-hidden">
                                <AnimatePresence mode="wait">
                                    <motion.p
                                        key={roleIndex}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{ duration: 0.4 }}
                                        className="text-white/50 text-base md:text-lg tracking-wide"
                                    >
                                        {tr.hero.roles[roleIndex]}
                                    </motion.p>
                                </AnimatePresence>
                            </div>

                            {/* Stats */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1 }}
                                className="flex gap-12 mb-10"
                            >
                                <div>
                                    <div className="text-4xl md:text-5xl font-serif text-white">15</div>
                                    <div className="text-xs uppercase tracking-wider text-white/40 mt-1">{tr.hero.stat1label}</div>
                                </div>
                                <div>
                                    <div className="text-4xl md:text-5xl font-serif text-white">19</div>
                                    <div className="text-xs uppercase tracking-wider text-white/40 mt-1">{tr.hero.stat2label}</div>
                                </div>
                            </motion.div>

                            {/* CTAs */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.2 }}
                                className="flex flex-col sm:flex-row items-start gap-4"
                            >
                                <a
                                    href="#contacts"
                                    className="magnetic-btn bg-brand-gold text-brand-black px-8 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-white transition-colors duration-300"
                                >
                                    {tr.hero.cta} →
                                </a>
                                <a
                                    href="https://wa.me/971545495353"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-white/50 hover:text-white text-sm tracking-wide transition-colors py-4"
                                >
                                    {tr.hero.whatsapp}
                                </a>
                            </motion.div>
                        </div>

                        {/* Right column — Description & Quote */}
                        <motion.div
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                            className="hidden lg:block"
                        >
                            <p className="text-white/60 text-base leading-relaxed mb-8">
                                {tr.hero.description}
                            </p>

                            <blockquote className="border-l-2 border-white/30 pl-6">
                                <p className="text-white/80 text-base leading-relaxed">
                                    {tr.hero.quote}
                                </p>
                            </blockquote>
                        </motion.div>
                    </div>
                </GlassCard>
            </div>

            {/* Scroll indicator */}
            <motion.a
                href="#services"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 hover:text-white/60 transition-colors"
            >
                <span className="text-[10px] uppercase tracking-[0.3em]">{tr.hero.scroll}</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                >
                    <ArrowDown className="w-4 h-4" />
                </motion.div>
            </motion.a>
        </section>
    );
}
