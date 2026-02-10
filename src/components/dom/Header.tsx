"use client";

import { useState, useEffect } from "react";
import { useStore } from "@/lib/store";
import { t } from "@/lib/translations";
import { Menu, X } from "lucide-react";

const LOGO_URL = "https://lyukos.com/wp-content/uploads/2025/06/logo.svg";

const navLinks = [
    { key: "services" as const, href: "#services" },
    { key: "about" as const, href: "#about" },
    { key: "news" as const, href: "#news" },
    { key: "contacts" as const, href: "#contacts" },
    { key: "tea" as const, href: "#tea" },
];

export default function Header() {
    const { locale, toggleLocale } = useStore();
    const tr = t(locale);
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <>
            <header
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "glass-header py-3 px-4 md:px-8" : "py-5 px-6 md:px-10 bg-transparent"
                    }`}
            >
                <div className="max-w-[1400px] mx-auto flex justify-between items-center">
                    {/* Logo */}
                    <a href="#" className="flex-shrink-0">
                        <img
                            src={LOGO_URL}
                            alt="Lyutovich"
                            className="h-7 md:h-8 w-auto brightness-0 invert"
                        />
                    </a>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex gap-8 text-[13px] uppercase tracking-[0.15em] font-medium">
                        {navLinks.map((link) => (
                            <a
                                key={link.key}
                                href={link.href}
                                className="relative text-white/70 hover:text-white transition-colors duration-300 group"
                            >
                                {tr.nav[link.key]}
                                <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
                            </a>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleLocale}
                            className="text-xs font-bold tracking-wider cursor-pointer hover:text-brand-gold transition-colors"
                        >
                            <span className={locale === "ru" ? "text-white" : "text-white/40"}>RU</span>
                            <span className="text-white/30 mx-1">/</span>
                            <span className={locale === "en" ? "text-white" : "text-white/40"}>EN</span>
                        </button>

                        <button
                            className="lg:hidden text-white"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Menu"
                        >
                            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-40 bg-brand-dark/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 transition-all duration-500 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                    }`}
            >
                {navLinks.map((link) => (
                    <a
                        key={link.key}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="text-2xl font-serif text-white/80 hover:text-white transition-colors"
                    >
                        {tr.nav[link.key]}
                    </a>
                ))}
                <button
                    onClick={() => { toggleLocale(); setMenuOpen(false); }}
                    className="mt-6 text-sm font-bold tracking-wider text-white/50 hover:text-white"
                >
                    {locale === "ru" ? "Switch to English" : "Переключить на Русский"}
                </button>
            </div>
        </>
    );
}
