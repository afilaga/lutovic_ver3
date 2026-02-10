"use client";

import { useStore } from "@/lib/store";
import { t } from "@/lib/translations";
import { ArrowUpRight } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

const LOGO_URL = "https://lyukos.com/wp-content/uploads/2025/06/logo.svg";

const socialLinks = [
    { name: "Telegram", url: "https://t.me/KonstantinLyutovich" },
    { name: "YouTube", url: "https://www.youtube.com/@KLyutovich" },
    { name: "Instagram", url: "https://instagram.com" },
    { name: "WhatsApp", url: "https://wa.me/971545495353" },
];

export default function Footer() {
    const { locale } = useStore();
    const tr = t(locale);
    const nav = tr.nav;

    const navLinks = [
        { label: nav.services, href: "#services" },
        { label: nav.about, href: "#about" },
        { label: nav.news, href: "#news" },
        { label: nav.contacts, href: "#contacts" },
    ];

    return (
        <footer className="relative z-10 pt-20 pb-8 px-6 md:px-10">
            {/* Gradient to darken toward bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

            <div className="relative z-10 max-w-[1400px] mx-auto">
                <GlassCard intensity="medium" className="p-8 md:p-12 mb-8">
                    {/* 4-column grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
                        {/* Col 1: Logo + Tagline */}
                        <div>
                            <img src={LOGO_URL} alt="Lyutovich" className="h-7 w-auto brightness-0 invert mb-4" />
                            <p className="text-white/50 text-sm leading-relaxed">
                                {tr.footer.tagline}
                            </p>
                        </div>

                        {/* Col 2: Navigation */}
                        <div>
                            <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-5">
                                {locale === "ru" ? "Навигация" : "Navigation"}
                            </h5>
                            <ul className="space-y-3">
                                {navLinks.map((link) => (
                                    <li key={link.href}>
                                        <a href={link.href} className="text-white/60 hover:text-white text-sm transition-colors">
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Col 3: Social */}
                        <div>
                            <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-5">
                                {locale === "ru" ? "Социальные сети" : "Social Media"}
                            </h5>
                            <ul className="space-y-3">
                                {socialLinks.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white/60 hover:text-white text-sm transition-colors inline-flex items-center gap-1"
                                        >
                                            {link.name} <ArrowUpRight className="w-3 h-3" />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Col 4: Company */}
                        <div>
                            <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-white/30 mb-5">
                                {locale === "ru" ? "Компания" : "Company"}
                            </h5>
                            <p className="text-white/60 text-sm leading-relaxed mb-3">
                                {tr.footer.company}
                            </p>
                            <a
                                href="https://2088realestate.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white/80 hover:text-white text-sm transition-colors inline-flex items-center gap-1"
                            >
                                2088realestate.com <ArrowUpRight className="w-3 h-3" />
                            </a>
                        </div>
                    </div>

                    {/* SEO line */}
                    <div className="border-t border-white/5 pt-6 mb-6">
                        <p className="text-white/20 text-[11px] leading-relaxed">
                            {tr.footer.seo}
                        </p>
                    </div>

                    {/* Bottom line */}
                    <div className="flex flex-col sm:flex-row justify-between text-[11px] text-white/30 gap-2">
                        <p>{tr.footer.copy}</p>
                        <p>Dubai, UAE · +971 54 549 5353</p>
                    </div>
                </GlassCard>
            </div>
        </footer>
    );
}
