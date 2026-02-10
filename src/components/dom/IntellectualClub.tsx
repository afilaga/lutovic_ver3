"use client";

import { useStore } from "@/lib/store";
import { t } from "@/lib/translations";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import GlassCard from "@/components/ui/GlassCard";

const TG_LINK = "https://t.me/KonstantinLyutovich";

const photos = [
    "https://images.unsplash.com/photo-1545956799-eb39b23269aa?w=800&q=80",
    "https://images.unsplash.com/photo-1594498653385-d5172c532c00?w=800&q=80",
];

export default function IntellectualClub() {
    const { locale } = useStore();
    const tr = t(locale);
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
    const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
    const y2 = useTransform(scrollYProgress, [0, 1], [40, -40]);

    return (
        <section id="tea" ref={sectionRef} className="relative z-10 py-24 md:py-32 px-6 md:px-10 overflow-hidden">
            <div className="max-w-[1400px] mx-auto">
                <GlassCard intensity="high" className="p-8 md:p-12">
                    {/* Label */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-white/60 text-xs tracking-[0.2em] uppercase font-medium mb-6"
                    >
                        {tr.club.label}
                    </motion.p>

                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight mb-8 text-white">
                                {tr.club.h2}
                            </h2>
                            <p className="text-white/60 text-lg leading-relaxed">
                                {tr.club.desc}
                            </p>
                        </motion.div>

                        {/* Parallax photos */}
                        <div className="relative h-[400px] md:h-[500px]">
                            <motion.div style={{ y: y1 }} className="absolute top-0 left-0 w-[65%] z-10">
                                <img src={photos[0]} alt="Tea ceremony" className="w-full h-[300px] md:h-[380px] object-cover rounded-xl" />
                            </motion.div>
                            <motion.div style={{ y: y2 }} className="absolute bottom-0 right-0 w-[55%]">
                                <img src={photos[1]} alt="Gongfu cha" className="w-full h-[250px] md:h-[320px] object-cover rounded-xl" />
                                <p className="text-white/30 text-[10px] uppercase tracking-[0.3em] mt-3 text-right">
                                    {tr.club.floatingCaption}
                                </p>
                            </motion.div>
                        </div>
                    </div>

                    {/* Cards */}
                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        {tr.club.cards.map((card, i) => (
                            <motion.div
                                key={card.num}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="bg-white/8 backdrop-blur-lg p-6 md:p-8 hover:bg-white/15 transition-colors rounded-xl"
                            >
                                <span className="text-white/40 text-xs font-bold tracking-widest">{card.num}</span>
                                <h3 className="font-serif text-xl mt-4 mb-2 text-white">{card.title}</h3>
                                <p className="text-white/30 text-xs uppercase tracking-wider mb-4">{card.subtitle}</p>
                                <p className="text-white/60 text-sm leading-relaxed">{card.text}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* CTA */}
                    <a
                        href={TG_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="magnetic-btn inline-flex items-center gap-2 bg-brand-gold text-brand-black px-8 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-white transition-colors"
                    >
                        {tr.club.cta} <ArrowUpRight className="w-4 h-4" />
                    </a>
                </GlassCard>
            </div>
        </section>
    );
}
