"use client";

import { useState, useCallback } from "react";
import { useStore } from "@/lib/store";
import { t } from "@/lib/translations";
import { motion } from "framer-motion";
import { Play, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

const PHOTO_URL = "https://lyukos.com/wp-content/uploads/2025/11/bez-imeni-1.png";
const YT_CHANNEL = "https://www.youtube.com/@KLyutovich";
const TG_LINK = "https://t.me/KonstantinLyutovich";

const newsImages = [
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80",
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80",
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
];

export default function NewsYoutube() {
    const { locale } = useStore();
    const tr = t(locale);
    const [activeVideo, setActiveVideo] = useState(0);
    const [playing, setPlaying] = useState(false);

    const prev = useCallback(() => {
        setActiveVideo((v) => (v === 0 ? tr.news.videos.length - 1 : v - 1));
        setPlaying(false);
    }, [tr.news.videos.length]);

    const next = useCallback(() => {
        setActiveVideo((v) => (v + 1) % tr.news.videos.length);
        setPlaying(false);
    }, [tr.news.videos.length]);

    const video = tr.news.videos[activeVideo];

    return (
        <section id="news" className="relative z-10 py-24 md:py-32 px-6 md:px-10">
            <div className="max-w-[1400px] mx-auto">
                <GlassCard intensity="high" className="p-8 md:p-12">
                    {/* Label */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-white/60 text-xs tracking-[0.2em] uppercase font-medium mb-12"
                    >
                        {tr.news.label}
                    </motion.p>

                    {/* ── Bio Section ── */}
                    <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 lg:gap-20 mb-24">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="rounded-xl overflow-hidden"
                        >
                            <img
                                src={PHOTO_URL}
                                alt="Konstantin Lyutovich"
                                className="w-full aspect-[3/4] object-cover object-top"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="flex flex-col justify-center"
                        >
                            {tr.news.bio.map((p, i) => (
                                <p key={i} className="text-white/60 text-lg leading-relaxed mb-4">{p}</p>
                            ))}
                            <div className="flex flex-wrap gap-6 mt-6">
                                {tr.news.bioStats.map((s) => (
                                    <span key={s} className="text-sm font-bold tracking-wide text-white border-b-2 border-white/20 pb-1">{s}</span>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* ── YouTube Section ── */}
                    <div className="mb-24">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                <Play className="w-4 h-4 text-brand-black fill-brand-black" />
                            </div>
                            <span className="text-white/60">
                                {tr.news.ytTitle}{" "}
                                <a href={YT_CHANNEL} target="_blank" rel="noopener noreferrer" className="text-white hover:underline">
                                    @KLyutovich
                                </a>
                            </span>
                        </div>

                        {/* Main player */}
                        <div className="relative aspect-video bg-black/30 mb-4 overflow-hidden rounded-xl">
                            {playing ? (
                                <iframe
                                    src={`https://www.youtube.com/embed/${video.id}?autoplay=1`}
                                    className="absolute inset-0 w-full h-full"
                                    allow="autoplay; encrypted-media"
                                    allowFullScreen
                                />
                            ) : (
                                <div
                                    className="absolute inset-0 cursor-pointer group"
                                    onClick={() => setPlaying(true)}
                                >
                                    <img
                                        src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                                        alt={video.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                                        <div className="w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <Play className="w-8 h-8 text-brand-black fill-brand-black ml-1" />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Video info + controls */}
                        <div className="flex items-center justify-between mb-8">
                            <p className="text-white/50 text-sm">
                                {video.title}
                                <span className="text-white/20 mx-2">·</span>
                                <span className="text-white/30">{activeVideo + 1} / {tr.news.videos.length}</span>
                            </p>
                            <div className="flex gap-2">
                                <button onClick={prev} className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors rounded-lg">
                                    <ChevronLeft className="w-4 h-4 text-white" />
                                </button>
                                <button onClick={next} className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors rounded-lg">
                                    <ChevronRight className="w-4 h-4 text-white" />
                                </button>
                            </div>
                        </div>

                        {/* Subscribe CTA */}
                        <a
                            href={`${YT_CHANNEL}?sub_confirmation=1`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="magnetic-btn inline-flex items-center gap-2 bg-brand-gold text-brand-black px-8 py-4 text-sm font-bold tracking-[0.15em] uppercase hover:bg-white transition-colors"
                        >
                            {tr.news.ytSubscribe} <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>

                    {/* ── News Cards ── */}
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        {tr.news.articles.map((article, i) => (
                            <motion.article
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group bg-white/8 backdrop-blur-lg overflow-hidden rounded-xl hover:bg-white/15 transition-colors"
                            >
                                <div className="h-48 overflow-hidden">
                                    <img
                                        src={newsImages[i]}
                                        alt={article.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-5">
                                    <div className="flex items-center gap-3 mb-3 text-xs">
                                        <span className="text-white/40">{article.date}</span>
                                        <span className="bg-white/10 text-white/80 px-2 py-0.5 font-medium rounded">{article.tag}</span>
                                    </div>
                                    <h3 className="font-serif text-lg mb-2 leading-snug text-white">{article.title}</h3>
                                    <p className="text-white/50 text-sm leading-relaxed">{article.text}</p>
                                </div>
                            </motion.article>
                        ))}
                    </div>

                    {/* Telegram CTA */}
                    <a
                        href={TG_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm tracking-wide transition-colors group"
                    >
                        {tr.news.tgCta}
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                </GlassCard>
            </div>
        </section>
    );
}
