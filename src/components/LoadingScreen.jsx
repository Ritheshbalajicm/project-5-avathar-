import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame } from 'lucide-react';

export const LoadingScreen = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => {
                        setIsVisible(false);
                        setTimeout(() => onComplete?.(), 600);
                    }, 400);
                    return 100;
                }
                return prev + Math.random() * 12;
            });
        }, 120);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="fixed inset-0 z-[1000] flex flex-col items-center justify-center overflow-hidden"
                    style={{ backgroundColor: '#030304' }}
                >
                    {/* Animated Background Glow */}
                    <motion.div
                        className="absolute inset-0"
                        style={{
                            background: 'radial-gradient(ellipse at center, rgba(255, 59, 16, 0.08) 0%, transparent 60%)'
                        }}
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 3, repeat: Infinity }}
                    />

                    {/* Pulsing Rings */}
                    {[1, 2, 3].map((ring) => (
                        <motion.div
                            key={ring}
                            className="absolute rounded-full border"
                            style={{
                                width: 150 + ring * 80,
                                height: 150 + ring * 80,
                                borderColor: `rgba(255, 59, 16, ${0.1 / ring})`
                            }}
                            animate={{
                                scale: [1, 1.1, 1],
                                opacity: [0.3 / ring, 0.5 / ring, 0.3 / ring]
                            }}
                            transition={{ duration: 2, repeat: Infinity, delay: ring * 0.3 }}
                        />
                    ))}

                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6 }}
                        className="mb-12 text-center relative z-10"
                    >
                        <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <h1
                                className="text-4xl md:text-6xl font-bold text-white tracking-[0.3em]"
                                style={{
                                    fontFamily: "'Cinzel Decorative', serif",
                                    textShadow: '0 0 40px rgba(255, 59, 16, 0.3)'
                                }}
                            >
                                AVATAR
                            </h1>
                        </motion.div>
                        <motion.div
                            className="flex items-center justify-center gap-2 mt-2"
                            animate={{ opacity: [0.7, 1, 0.7] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        >
                            <span style={{ width: '20px', height: '1px', backgroundColor: '#ff3b10' }} />
                            <Flame size={14} style={{ color: '#ff3b10' }} />
                            <p
                                className="text-xs tracking-[0.6em] font-bold"
                                style={{ color: '#ff3b10' }}
                            >
                                FIRE & ASH
                            </p>
                            <Flame size={14} style={{ color: '#ff3b10' }} />
                            <span style={{ width: '20px', height: '1px', backgroundColor: '#ff3b10' }} />
                        </motion.div>
                    </motion.div>

                    {/* Loading Ring */}
                    <div className="relative w-32 h-32 mb-8">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                            {/* Background Circle */}
                            <circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                stroke="rgba(255,255,255,0.08)"
                                strokeWidth="2"
                            />
                            {/* Progress Circle */}
                            <motion.circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                stroke="url(#gradient)"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeDasharray={283}
                                strokeDashoffset={283 - (283 * Math.min(progress, 100)) / 100}
                                style={{ filter: 'drop-shadow(0 0 8px rgba(255, 59, 16, 0.5))' }}
                            />
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#ff3b10" />
                                    <stop offset="50%" stopColor="#ff9500" />
                                    <stop offset="100%" stopColor="#ff5722" />
                                </linearGradient>
                            </defs>
                        </svg>

                        {/* Percentage */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.span
                                className="text-2xl font-bold text-white font-mono"
                                style={{ textShadow: '0 0 20px rgba(255, 59, 16, 0.3)' }}
                            >
                                {Math.min(Math.floor(progress), 100)}%
                            </motion.span>
                        </div>
                    </div>

                    {/* Loading Text */}
                    <motion.p
                        animate={{ opacity: [0.4, 1, 0.4] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="text-white/60 text-xs tracking-[0.5em] uppercase"
                    >
                        Initializing Experience
                    </motion.p>

                    {/* Bottom Progress Bar */}
                    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-64">
                        <div
                            className="h-0.5 rounded-full overflow-hidden"
                            style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                        >
                            <motion.div
                                className="h-full rounded-full"
                                style={{
                                    width: `${Math.min(progress, 100)}%`,
                                    background: 'linear-gradient(90deg, #ff3b10, #ff9500)',
                                    boxShadow: '0 0 10px rgba(255, 59, 16, 0.5)'
                                }}
                            />
                        </div>
                    </div>

                    {/* Floating Particles */}
                    {Array.from({ length: 8 }).map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute rounded-full"
                            style={{
                                width: 3 + Math.random() * 4,
                                height: 3 + Math.random() * 4,
                                background: 'rgba(255, 59, 16, 0.6)',
                                left: `${20 + Math.random() * 60}%`,
                                bottom: '-10px'
                            }}
                            animate={{
                                y: [0, -400 - Math.random() * 200],
                                x: [0, (Math.random() - 0.5) * 100],
                                opacity: [0, 0.8, 0]
                            }}
                            transition={{
                                duration: 3 + Math.random() * 2,
                                repeat: Infinity,
                                delay: Math.random() * 2
                            }}
                        />
                    ))}
                </motion.div>
            )}
        </AnimatePresence>
    );
};
