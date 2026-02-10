"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { t } from "@/lib/translations";
import { motion } from "framer-motion";
import { MapPin, Phone, Send, Video, Building2, ArrowRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

const WA_LINK = "https://wa.me/971545495353";
const TG_LINK = "https://t.me/Konstantin_Lyutovich";
const YT_LINK = "https://www.youtube.com/@KLyutovich";
const TG_CHANNEL = "https://t.me/KonstantinLyutovich";
const PHOTO_URL = "https://lyukos.com/wp-content/uploads/2025/11/bez-imeni-1.png";

export default function Contacts() {
    const { locale } = useStore();
    const tr = t(locale);
    const [tab, setTab] = useState<"zoom" | "visit">("zoom");

    return (
        <section id="contacts" className="relative z-10 py-24 md:py-32 px-6 md:px-10">
            <div className="max-w-[1400px] mx-auto">
                <GlassCard intensity="high" className="p-8 md:p-12">
                    {/* Label */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-white/60 text-xs tracking-[0.2em] uppercase font-medium mb-6"
                    >
                        {tr.contacts.label}
                    </motion.p>

                    <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 mb-16">
                        {/* Portrait */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative rounded-xl overflow-hidden"
                        >
                            <img
                                src={PHOTO_URL}
                                alt="Konstantin Lyutovich"
                                className="w-full aspect-[3/4] object-cover object-top"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
                                <p className="text-white font-serif text-xl">Konstantin Lyutovich</p>
                            </div>
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col justify-center"
                        >
                            <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-4 text-white">{tr.contacts.h2}</h2>
                            <p className="text-white/50 text-lg leading-relaxed mb-10">{tr.contacts.desc}</p>

                            {/* Contact details */}
                            <div className="space-y-5 mb-10">
                                <div className="flex items-start gap-4">
                                    <MapPin className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-medium text-white">{tr.contacts.office}</p>
                                        <p className="text-white/50 text-sm">The Opus by Omniyat · Tower A, Office 1006, Al A&apos;amal St, Business Bay, Dubai</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Phone className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-medium text-white">{tr.contacts.phone}</p>
                                        <a href="tel:+971545495353" className="text-white/50 text-sm hover:text-white transition-colors">+971 54 549 5353</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Send className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-medium text-white">{tr.contacts.telegram}</p>
                                        <a href={TG_LINK} target="_blank" rel="noopener noreferrer" className="text-white/50 text-sm hover:text-white transition-colors">@Konstantin_Lyutovich</a>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <Video className="w-5 h-5 text-white/60 flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-medium text-white">{tr.contacts.media}</p>
                                        <div className="flex gap-3 text-sm">
                                            <a href={YT_LINK} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">YouTube</a>
                                            <a href={TG_CHANNEL} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">Telegram</a>
                                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">Instagram</a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Tabs */}
                            <div className="border-b border-white/10 mb-6 flex gap-6">
                                <button
                                    onClick={() => setTab("zoom")}
                                    className={`pb-3 text-sm font-medium transition-colors flex items-center gap-2 ${tab === "zoom" ? "border-b-2 border-white text-white" : "text-white/40 hover:text-white/60"
                                        }`}
                                >
                                    <Video className="w-4 h-4" /> {tr.contacts.tabs.zoom.title}
                                </button>
                                <button
                                    onClick={() => setTab("visit")}
                                    className={`pb-3 text-sm font-medium transition-colors flex items-center gap-2 ${tab === "visit" ? "border-b-2 border-white text-white" : "text-white/40 hover:text-white/60"
                                        }`}
                                >
                                    <Building2 className="w-4 h-4" /> {tr.contacts.tabs.visit.title}
                                </button>
                            </div>

                            <p className="text-white/60 text-sm leading-relaxed mb-8">
                                {tab === "zoom" ? tr.contacts.tabs.zoom.text : tr.contacts.tabs.visit.text}
                            </p>

                            {/* CTAs */}
                            <div className="flex flex-col sm:flex-row items-start gap-4">
                                <a
                                    href={WA_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="magnetic-btn inline-flex items-center gap-2 bg-brand-gold text-brand-black px-8 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-white transition-colors"
                                >
                                    {tab === "zoom" ? tr.contacts.ctaZoom : tr.contacts.ctaVisit}
                                    <ArrowRight className="w-4 h-4" />
                                </a>
                                <a
                                    href="tel:+971545495353"
                                    className="text-white/40 hover:text-white text-sm tracking-wide transition-colors py-4"
                                >
                                    {tr.contacts.ctaCall}
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Process Steps */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
                    >
                        {tr.contacts.steps.map((step, i) => (
                            <div key={i} className="relative border-t-2 border-white/20 pt-4">
                                <span className="text-white/40 text-xs font-bold">{String(i + 1).padStart(2, "0")}</span>
                                <p className="text-white/60 text-sm mt-2 leading-relaxed">{step}</p>
                            </div>
                        ))}
                    </motion.div>

                    {/* Office photo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="mt-16 relative rounded-xl overflow-hidden"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80"
                            alt="The Opus by Omniyat"
                            className="w-full h-[300px] md:h-[400px] object-cover"
                        />
                        <p className="text-white/40 text-xs mt-3 italic">
                            {locale === "ru"
                                ? "Знаковое здание Захи Хадид — The Opus by Omniyat, Business Bay"
                                : "Zaha Hadid's iconic building — The Opus by Omniyat, Business Bay"}
                        </p>
                    </motion.div>
                </GlassCard>
            </div>
        </section>
    );
}
