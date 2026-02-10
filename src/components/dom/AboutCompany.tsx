"use client";

import { useStore } from "@/lib/store";
import { t } from "@/lib/translations";
import { motion } from "framer-motion";
import { ArrowUpRight, Shield } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

export default function AboutCompany() {
    const { locale } = useStore();
    const tr = t(locale);

    return (
        <section id="about" className="relative z-10 py-24 md:py-32 px-6 md:px-10">
            <div className="max-w-[1400px] mx-auto">
                <GlassCard intensity="high" className="p-8 md:p-12">
                    {/* Label */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-white/60 text-xs tracking-[0.2em] uppercase font-medium mb-6"
                    >
                        {tr.about.label}
                    </motion.p>

                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
                        {/* Text */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                        >
                            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight mb-8 text-white">
                                {tr.about.h2}
                            </h2>
                            <p className="text-white/60 text-lg leading-relaxed mb-4">
                                {tr.about.desc1}
                            </p>
                            <p className="text-white/60 text-lg leading-relaxed mb-8">
                                {tr.about.desc2}
                            </p>

                            {/* License badge */}
                            <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-full px-5 py-3 text-sm mb-8">
                                <Shield className="w-4 h-4 text-white/60" />
                                <span className="text-white/80">{tr.about.license}</span>
                            </div>

                            <div>
                                <a
                                    href="https://2088realestate.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="magnetic-btn inline-flex items-center gap-2 bg-brand-gold text-brand-black px-8 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-white transition-colors"
                                >
                                    {tr.about.cta} <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </div>
                        </motion.div>

                        {/* Photo */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative overflow-hidden rounded-xl group"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80"
                                alt="Dubai Skyline"
                                className="w-full h-[500px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                                <p className="text-white/70 text-xs tracking-wider uppercase">{tr.about.photoCaption}</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Values Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {tr.about.values.map((val, i) => (
                            <motion.div
                                key={val.num}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="border-t-2 border-white/20 pt-6"
                            >
                                <span className="text-white/40 text-xs font-bold tracking-widest">{val.num}</span>
                                <h3 className="font-serif text-xl mt-3 mb-3 text-white">{val.title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed">{val.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </GlassCard>
            </div>
        </section>
    );
}
