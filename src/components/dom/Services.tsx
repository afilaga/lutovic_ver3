"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { t } from "@/lib/translations";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

export default function Services() {
    const { locale } = useStore();
    const tr = t(locale);
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

    return (
        <section id="services" className="relative z-10 py-24 md:py-32 px-6 md:px-10">
            <div className="max-w-[1400px] mx-auto">
                <GlassCard intensity="high" className="p-8 md:p-12">
                    {/* Label */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-white/60 text-xs tracking-[0.2em] uppercase font-medium mb-6"
                    >
                        {tr.services.label}
                    </motion.p>

                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-6 text-white">
                                {tr.services.h2}
                            </h2>
                            <p className="text-white/50 text-lg leading-relaxed">
                                {tr.services.subtitle}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="hidden lg:block rounded-xl overflow-hidden"
                        >
                            <img
                                src="https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?w=800&q=80"
                                alt="Dubai"
                                className="w-full h-[350px] object-cover"
                            />
                        </motion.div>
                    </div>

                    {/* Accordion */}
                    <div className="divide-y divide-white/10 border-t border-b border-white/10">
                        {tr.services.items.map((item, i) => (
                            <motion.div
                                key={item.num}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <button
                                    onClick={() => toggle(i)}
                                    className="w-full flex items-center justify-between py-6 md:py-8 text-left group"
                                >
                                    <div className="flex items-center gap-4 md:gap-8">
                                        <span className="text-white/40 text-xs font-bold tracking-widest">{item.num}</span>
                                        <span className="font-serif text-xl md:text-2xl text-white group-hover:text-white/80 transition-colors">
                                            {item.title}
                                        </span>
                                    </div>
                                    <ChevronDown
                                        className={`w-5 h-5 text-white/40 transition-transform duration-300 flex-shrink-0 ${openIndex === i ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                <div className={`accordion-content ${openIndex === i ? "open" : ""}`}>
                                    <div className="accordion-inner">
                                        <div className="pb-8 pl-8 md:pl-20 pr-4">
                                            <p className="text-white/50 mb-4">{item.brief}</p>
                                            <ul className="space-y-2 mb-6">
                                                {item.details.map((d) => (
                                                    <li key={d} className="flex items-start gap-2 text-sm text-white/60">
                                                        <span className="text-white/40 mt-1">▪</span>
                                                        {d}
                                                    </li>
                                                ))}
                                            </ul>
                                            <a
                                                href="#contacts"
                                                className="inline-flex items-center gap-2 bg-brand-gold text-brand-black px-6 py-3 text-xs font-bold tracking-[0.15em] uppercase hover:bg-white transition-colors"
                                            >
                                                {tr.services.order} <ArrowRight className="w-3 h-3" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Section CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mt-12 flex flex-col sm:flex-row items-start gap-4"
                    >
                        <a
                            href="#contacts"
                            className="magnetic-btn inline-flex items-center gap-2 bg-brand-gold text-brand-black px-8 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-white transition-colors"
                        >
                            {tr.services.cta} <ArrowRight className="w-4 h-4" />
                        </a>
                        <a
                            href="https://wa.me/971545495353"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white/40 hover:text-white text-sm tracking-wide transition-colors py-4"
                        >
                            — WhatsApp
                        </a>
                    </motion.div>
                </GlassCard>
            </div>
        </section>
    );
}
