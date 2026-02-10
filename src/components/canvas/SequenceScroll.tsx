"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

interface SequenceScrollProps {
    heroPath: string;
    heroFrames: number;
    scrollPath: string;
    scrollFrames: number;
    className?: string;
}

/**
 * Full-site scrollytelling background:
 * 
 * HERO (top of page, no scroll):
 *   sequence1 plays ping-pong at 24fps (0→191→0→191→...)
 * 
 * SCROLL starts:
 *   sequence1 plays scroll-driven through Hero + About blocks (first ~2 viewports)
 *   Last frame of sequence1 = switchPoint
 *   Then sequence2 takes over for the rest of the page
 */
export default function SequenceScroll({
    heroPath,
    heroFrames,
    scrollPath,
    scrollFrames,
    className = "",
}: SequenceScrollProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [heroImages, setHeroImages] = useState<HTMLImageElement[]>([]);
    const [scrollImages, setScrollImages] = useState<HTMLImageElement[]>([]);
    const [heroLoaded, setHeroLoaded] = useState(false);
    const [scrollLoaded, setScrollLoaded] = useState(false);

    const loopFrameRef = useRef(0);
    const loopDirRef = useRef(1); // 1 = forward, -1 = backward (ping-pong)
    const loopRafRef = useRef<number>(0);
    const isLoopingRef = useRef(true);
    const lastDrawnRef = useRef<string>("");

    const { scrollY } = useScroll();
    const [windowHeight, setWindowHeight] = useState(0);
    const [documentHeight, setDocumentHeight] = useState(0);

    // switchPoint: sequence1 ends after ~2 viewports of scroll
    const switchFraction = useRef(0);

    // Resize handler
    useEffect(() => {
        const handleResize = () => {
            setWindowHeight(window.innerHeight);
            const totalScroll = document.body.scrollHeight - window.innerHeight;
            setDocumentHeight(totalScroll);

            // sequence1 covers first 2 viewports worth of scroll
            // (Hero height + About height ≈ 2vh)
            if (totalScroll > 0) {
                switchFraction.current = Math.min(0.25, (window.innerHeight * 2) / totalScroll);
            }

            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };

        handleResize();
        const timer = setTimeout(handleResize, 2000);
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
            clearTimeout(timer);
        };
    }, []);

    // Preload sequence1 (hero)
    useEffect(() => {
        const load = async () => {
            const promises: Promise<HTMLImageElement>[] = [];
            for (let i = 0; i < heroFrames; i++) {
                const img = new Image();
                img.src = `${heroPath}/${i.toString().padStart(3, "0")}.jpg`;
                promises.push(
                    new Promise<HTMLImageElement>((resolve) => {
                        img.onload = () => resolve(img);
                        img.onerror = () => resolve(img);
                    })
                );
            }
            const imgs = await Promise.all(promises);
            setHeroImages(imgs);
            setHeroLoaded(true);
        };
        load();
    }, [heroPath, heroFrames]);

    // Preload sequence2 (scroll)
    useEffect(() => {
        const load = async () => {
            const promises: Promise<HTMLImageElement>[] = [];
            for (let i = 0; i < scrollFrames; i++) {
                const img = new Image();
                img.src = `${scrollPath}/${i.toString().padStart(3, "0")}.jpg`;
                promises.push(
                    new Promise<HTMLImageElement>((resolve) => {
                        img.onload = () => resolve(img);
                        img.onerror = () => resolve(img);
                    })
                );
            }
            const imgs = await Promise.all(promises);
            setScrollImages(imgs);
            setScrollLoaded(true);
        };
        load();
    }, [scrollPath, scrollFrames]);

    // Draw frame (cover fit)
    const drawFrame = useCallback((img: HTMLImageElement) => {
        const canvas = canvasRef.current;
        if (!canvas || !img || !img.naturalWidth) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const key = img.src;
        if (key === lastDrawnRef.current) return;
        lastDrawnRef.current = key;

        const w = canvas.width;
        const h = canvas.height;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        const scale = Math.max(w / iw, h / ih);
        const x = (w - iw * scale) / 2;
        const y = (h - ih * scale) / 2;

        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, x, y, iw * scale, ih * scale);
    }, []);

    // Ping-pong loop for Hero (when at top)
    useEffect(() => {
        if (!heroLoaded || heroImages.length === 0) return;

        const FPS = 24;
        const interval = 1000 / FPS;
        let lastTime = 0;

        const animate = (time: number) => {
            if (!isLoopingRef.current) return;

            if (time - lastTime >= interval) {
                lastTime = time;

                // Ping-pong
                const f = loopFrameRef.current + loopDirRef.current;
                if (f >= heroFrames - 1) {
                    loopDirRef.current = -1;
                    loopFrameRef.current = heroFrames - 1;
                } else if (f <= 0) {
                    loopDirRef.current = 1;
                    loopFrameRef.current = 0;
                } else {
                    loopFrameRef.current = f;
                }

                const img = heroImages[loopFrameRef.current];
                if (img) {
                    lastDrawnRef.current = "";
                    drawFrame(img);
                }
            }

            loopRafRef.current = requestAnimationFrame(animate);
        };

        isLoopingRef.current = true;
        loopRafRef.current = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(loopRafRef.current);
    }, [heroLoaded, heroImages, heroFrames, drawFrame]);

    // Scroll-driven rendering
    useMotionValueEvent(scrollY, "change", (latest) => {
        if (!heroLoaded || !canvasRef.current || documentHeight === 0) return;

        // At very top — let the loop run
        if (latest <= 10) {
            if (!isLoopingRef.current) {
                isLoopingRef.current = true;
                loopDirRef.current = 1;
                const FPS = 24;
                const interval = 1000 / FPS;
                let lastTime = 0;
                const animate = (time: number) => {
                    if (!isLoopingRef.current) return;
                    if (time - lastTime >= interval) {
                        lastTime = time;
                        const f = loopFrameRef.current + loopDirRef.current;
                        if (f >= heroFrames - 1) { loopDirRef.current = -1; loopFrameRef.current = heroFrames - 1; }
                        else if (f <= 0) { loopDirRef.current = 1; loopFrameRef.current = 0; }
                        else { loopFrameRef.current = f; }
                        const img = heroImages[loopFrameRef.current];
                        if (img) { lastDrawnRef.current = ""; drawFrame(img); }
                    }
                    loopRafRef.current = requestAnimationFrame(animate);
                };
                loopRafRef.current = requestAnimationFrame(animate);
            }
            return;
        }

        // Stop loop
        if (isLoopingRef.current) {
            isLoopingRef.current = false;
            cancelAnimationFrame(loopRafRef.current);
        }

        const progress = latest / documentHeight; // 0 → 1
        const sp = switchFraction.current;

        if (progress <= sp) {
            // Phase 1: sequence1 scroll-driven (0 → last frame)
            const t = progress / sp; // 0 → 1 within phase 1
            const idx = Math.min(heroFrames - 1, Math.floor(t * (heroFrames - 1)));
            const img = heroImages[idx];
            if (img) { lastDrawnRef.current = ""; drawFrame(img); }
        } else {
            // Phase 2: sequence2 scroll-driven (0 → last frame)
            if (!scrollLoaded || scrollImages.length === 0) return;
            const t = (progress - sp) / (1 - sp); // 0 → 1 within phase 2
            const idx = Math.min(scrollFrames - 1, Math.floor(t * (scrollFrames - 1)));
            const img = scrollImages[idx];
            if (img) { lastDrawnRef.current = ""; drawFrame(img); }
        }
    });

    const allLoaded = heroLoaded && scrollLoaded;

    return (
        <div className={`fixed top-0 left-0 w-full h-full z-0 ${className}`}>
            <canvas ref={canvasRef} className="w-full h-full object-cover" />
            {!allLoaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-black text-white/50 z-50">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-8 h-8 border-2 border-white/20 border-t-white/80 rounded-full animate-spin" />
                        <span className="text-sm tracking-widest uppercase">Loading</span>
                    </div>
                </div>
            )}
        </div>
    );
}
