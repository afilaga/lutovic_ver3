"use client";

import { useStore } from "@/lib/store";
import { t } from "@/lib/translations";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

export default function BusinessConsulting() {
    const { locale } = useStore();
    const tr = t(locale);

    return (
        <section className="relative z-10 py-24 md:py-32 px-6 md:px-10">
            <div className="max-w-[1400px] mx-auto">
                <GlassCard intensity="high" className="p-8 md:p-12">
                    {/* Label */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-white/60 text-xs tracking-[0.2em] uppercase font-medium mb-6"
                    >
                        {tr.business.label}
                    </motion.p>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight mb-16 max-w-3xl text-white"
                    >
                        {tr.business.h2}
                    </motion.h2>

                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-16">
                        {/* Left: Problem + Solution */}
                        <div className="space-y-8">
                            {/* Problem */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="border-l-2 border-white/30 pl-6"
                            >
                                <p className="text-xs uppercase tracking-[0.2em] text-white/40 font-medium mb-3">
                                    {locale === "ru" ? "ПРОБЛЕМА" : "PROBLEM"}
                                </p>
                                <p className="text-white/70 leading-relaxed">{tr.business.problem}</p>
                            </motion.div>

                            {/* Solution */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="border-l-2 border-white/20 pl-6"
                            >
                                <p className="text-xs uppercase tracking-[0.2em] text-white/40 font-medium mb-3">
                                    {locale === "ru" ? "РЕШЕНИЕ" : "SOLUTION"}
                                </p>
                                <p className="text-white/70 leading-relaxed">{tr.business.solution}</p>
                            </motion.div>

                            {/* 3 Directions */}
                            <div className="grid grid-cols-3 gap-4 pt-4">
                                {tr.business.dirs.map((dir, i) => (
                                    <motion.div
                                        key={dir.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 * i }}
                                        className="bg-white/8 backdrop-blur-lg p-4 md:p-5 text-center hover:bg-white/15 transition-colors rounded-lg"
                                    >
                                        <p className="font-serif text-lg mb-1 text-white">{dir.title}</p>
                                        <p className="text-[11px] uppercase tracking-wider text-white/40">{dir.sub}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Photo + Stats */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col gap-8"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
                                alt="Office"
                                className="w-full h-[300px] md:h-[350px] object-cover rounded-xl"
                            />

                            <div className="flex gap-12">
                                <div>
                                    <div className="text-4xl font-serif text-white">15<span className="text-white/40">+</span></div>
                                    <div className="text-xs uppercase tracking-wider text-white/40 mt-1">{tr.business.stat1}</div>
                                </div>
                                <div>
                                    <div className="text-4xl font-serif text-white">100<span className="text-white/40">%</span></div>
                                    <div className="text-xs uppercase tracking-wider text-white/40 mt-1">{tr.business.stat2}</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                    >
                        <a
                            href="#contacts"
                            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm tracking-wide transition-colors group"
                        >
                            {tr.business.cta}
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </motion.div>
                </GlassCard>
            </div>
        </section>
    );
}
