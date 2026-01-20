import React, { useState, useEffect, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Sparkles, ChevronDown, Flame } from 'lucide-react';

export const Hero = ({ onTrailerClick }) => {
    const { scrollYProgress } = useScroll();
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const textY = useTransform(scrollYProgress, [0, 0.4], [0, 100]);
    const scale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

    // Memoize particles to prevent re-renders
    const sparks = useMemo(() =>
        [...Array(8)].map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            delay: Math.random() * 3,
            duration: 6 + Math.random() * 4
        })), []);

    return (
        <section className="min-h-screen relative flex items-center justify-center overflow-hidden" style={{ backgroundColor: '#030304' }}>
            {/* Video Background */}
            <motion.div
                style={{ opacity: heroOpacity, scale }}
                className="absolute inset-0 z-0 will-change-transform"
            >
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover brightness-[0.35] contrast-[1.2] scale-110"
                    poster="/assets/hero_v2.png"
                    onError={(e) => { e.target.style.display = 'none'; }}
                >
                    <source src="https://cdn.pixabay.com/video/2020/07/30/45913-446225219_large.mp4" type="video/mp4" />
                </video>

                <img
                    src="/assets/hero_v2.png"
                    alt="Hero Background"
                    className="absolute inset-0 w-full h-full object-cover brightness-[0.35] contrast-[1.2] -z-10"
                />

                {/* Gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#030304]/90 via-transparent to-[#030304]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#030304]/70 via-transparent to-[#030304]/70" />

                {/* Volcanic Glow - CSS animation for performance */}
                <div
                    className="absolute bottom-0 left-0 right-0 h-1/2 animate-pulse"
                    style={{
                        background: 'linear-gradient(to top, rgba(255, 59, 16, 0.15), transparent)',
                    }}
                />
            </motion.div>

            {/* Simplified Rings - CSS animations */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="absolute w-[500px] h-[500px] md:w-[800px] md:h-[800px] border border-white/5 rounded-full animate-spin-slow" />
                <div
                    className="absolute w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full border-dashed animate-spin-slow"
                    style={{ borderWidth: '1px', borderColor: 'rgba(255, 59, 16, 0.15)', animationDirection: 'reverse', animationDuration: '45s' }}
                />
                <div
                    className="absolute w-[300px] h-[300px] md:w-[400px] md:h-[400px] border-2 rounded-full glow-pulse"
                    style={{ borderColor: 'rgba(255, 59, 16, 0.25)' }}
                />
                {/* Energy core - simple CSS */}
                <div
                    className="absolute w-[150px] h-[150px] rounded-full glow-pulse"
                    style={{
                        background: 'radial-gradient(circle, rgba(255, 59, 16, 0.4) 0%, transparent 70%)',
                        filter: 'blur(15px)'
                    }}
                />
            </div>

            {/* Minimal Flying sparks - reduced count */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {sparks.map((spark) => (
                    <motion.div
                        key={spark.id}
                        className="absolute"
                        style={{ left: spark.left, bottom: '-10px' }}
                        animate={{
                            y: [0, -800],
                            opacity: [0, 1, 0]
                        }}
                        transition={{
                            duration: spark.duration,
                            repeat: Infinity,
                            delay: spark.delay,
                            ease: 'linear'
                        }}
                    >
                        <Sparkles size={10} className="text-magma-red/70" />
                    </motion.div>
                ))}
            </div>

            {/* Content */}
            <motion.div
                style={{ y: textY }}
                className="relative z-10 text-center px-6 max-w-5xl will-change-transform"
            >
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="inline-flex items-center gap-3 px-6 py-2 rounded-full backdrop-blur-md border border-white/15 mb-8"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                >
                    <span className="w-2 h-2 rounded-full bg-magma-red animate-pulse" />
                    <span className="text-white/90 text-xs font-semibold tracking-[0.3em] uppercase">
                        James Cameron Presents
                    </span>
                </motion.div>

                {/* Main Title - optimized animations */}
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="leading-none"
                    style={{ fontFamily: "'Cinzel Decorative', serif" }}
                >
                    <span
                        className="block text-6xl md:text-[10rem] lg:text-[14rem] font-black text-white text-glow-animate"
                        style={{
                            textShadow: '0 0 80px rgba(255,255,255,0.2), 0 4px 40px rgba(0,0,0,0.9)',
                            letterSpacing: '0.05em'
                        }}
                    >
                        FIRE
                    </span>
                    <span
                        className="block text-5xl md:text-[8rem] lg:text-[12rem] font-black mt-[-0.1em]"
                        style={{
                            background: 'linear-gradient(135deg, #ff3b10 0%, #ff9500 50%, #ff5722 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            filter: 'drop-shadow(0 0 40px rgba(255,60,0,0.5))',
                            letterSpacing: '0.05em'
                        }}
                    >
                        & ASH
                    </span>
                </motion.h1>

                {/* Tagline */}
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="text-white/70 text-lg md:text-xl font-medium tracking-wide mt-8 max-w-2xl mx-auto"
                >
                    The fire rises. The ash falls. A new chapter in the saga of Pandora.
                </motion.p>

                {/* Date */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="mt-8 inline-flex items-center gap-4 text-white/60 text-sm tracking-[0.5em] uppercase font-semibold"
                >
                    <span className="h-px w-12 bg-gradient-to-r from-transparent to-magma-red" />
                    <span className="flex items-center gap-2">
                        <Flame size={14} style={{ color: '#ff3b10' }} />
                        December 19, 2025
                    </span>
                    <span className="h-px w-12 bg-gradient-to-l from-transparent to-magma-red" />
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <motion.button
                        onClick={onTrailerClick}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 px-8 py-4 rounded-2xl font-bold tracking-[0.15em] text-sm uppercase text-white shadow-2xl shimmer"
                        style={{
                            background: 'linear-gradient(135deg, #ff3b10, #ff5722)',
                            boxShadow: '0 10px 40px rgba(255, 59, 16, 0.4)'
                        }}
                    >
                        <Play size={18} fill="white" />
                        Watch Trailer
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-3 backdrop-blur-md border border-white/25 px-8 py-4 rounded-2xl font-bold tracking-[0.15em] text-sm uppercase text-white"
                        style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                    >
                        <Sparkles size={18} />
                        Explore World
                    </motion.button>
                </motion.div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
            >
                <span className="text-white/50 text-xs tracking-[0.3em] uppercase font-medium">
                    Scroll to Explore
                </span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="p-2 rounded-full border border-white/20"
                >
                    <ChevronDown size={20} style={{ color: '#ff3b10' }} />
                </motion.div>
            </motion.div>
        </section>
    );
};
