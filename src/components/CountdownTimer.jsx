import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Bell, Calendar } from 'lucide-react';

const TARGET_DATE = new Date('2025-12-19T00:00:00');

const FlipDigit = ({ value, label }) => {
    const [prevValue, setPrevValue] = useState(value);
    const [isFlipping, setIsFlipping] = useState(false);

    useEffect(() => {
        if (value !== prevValue) {
            setIsFlipping(true);
            const timer = setTimeout(() => {
                setPrevValue(value);
                setIsFlipping(false);
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [value, prevValue]);

    const displayValue = String(value).padStart(2, '0');

    return (
        <div className="flex flex-col items-center">
            <div className="relative">
                {/* Card container */}
                <div className="relative w-16 h-20 sm:w-20 sm:h-24 md:w-24 md:h-28 perspective-1000">
                    {/* Background card */}
                    <div
                        className="absolute inset-0 rounded-xl border border-white/10"
                        style={{
                            background: 'linear-gradient(180deg, rgba(20, 20, 24, 0.95) 0%, rgba(10, 10, 12, 0.95) 100%)',
                            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.05)'
                        }}
                    />

                    {/* Flip animation */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={value}
                            initial={{ rotateX: -90, opacity: 0 }}
                            animate={{ rotateX: 0, opacity: 1 }}
                            exit={{ rotateX: 90, opacity: 0 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="absolute inset-0 flex items-center justify-center"
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <span
                                className="text-3xl sm:text-4xl md:text-5xl font-bold text-white font-mono"
                                style={{
                                    textShadow: '0 0 30px rgba(255, 59, 16, 0.3)'
                                }}
                            >
                                {displayValue}
                            </span>
                        </motion.div>
                    </AnimatePresence>

                    {/* Center line */}
                    <div className="absolute left-0 right-0 top-1/2 h-px bg-black/30" />

                    {/* Glow effect */}
                    <motion.div
                        className="absolute -inset-1 rounded-xl pointer-events-none"
                        animate={{
                            boxShadow: isFlipping
                                ? '0 0 30px rgba(255, 59, 16, 0.4)'
                                : '0 0 10px rgba(255, 59, 16, 0.1)'
                        }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
            </div>

            {/* Label */}
            <span className="mt-3 text-[10px] sm:text-xs font-bold tracking-[0.3em] uppercase text-white/40">
                {label}
            </span>
        </div>
    );
};

const Separator = () => (
    <div className="flex flex-col items-center justify-center gap-2 mx-2 sm:mx-4">
        <motion.div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: '#ff3b10' }}
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
        />
        <motion.div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: '#ff3b10' }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity }}
        />
    </div>
);

export const CountdownTimer = ({ compact = false }) => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date();
            const difference = TARGET_DATE - now;

            if (difference > 0) {
                setTimeLeft({
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60)
                });
            }
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);
        return () => clearInterval(timer);
    }, []);

    if (compact) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-full backdrop-blur-md border border-white/10"
                style={{ backgroundColor: 'rgba(255, 59, 16, 0.1)' }}
            >
                <Flame size={16} className="text-magma-red" />
                <span className="text-white font-mono font-bold text-sm">
                    {timeLeft.days}d : {String(timeLeft.hours).padStart(2, '0')}h : {String(timeLeft.minutes).padStart(2, '0')}m
                </span>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="py-16"
        >
            {/* Header */}
            <div className="text-center mb-10">
                <motion.div
                    className="inline-flex items-center gap-3 px-5 py-2 rounded-full backdrop-blur-md border border-white/10 mb-6"
                    style={{ backgroundColor: 'rgba(255, 59, 16, 0.1)' }}
                    animate={{ boxShadow: ['0 0 20px rgba(255, 59, 16, 0.2)', '0 0 30px rgba(255, 59, 16, 0.4)', '0 0 20px rgba(255, 59, 16, 0.2)'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <Calendar size={14} className="text-magma-red" />
                    <span className="text-xs font-bold tracking-[0.3em] uppercase text-white/80">
                        December 19, 2025
                    </span>
                </motion.div>

                <h3
                    className="text-2xl md:text-3xl font-bold text-white tracking-wider"
                    style={{ fontFamily: "'Cinzel Decorative', serif" }}
                >
                    THE FIRE RISES IN
                </h3>
            </div>

            {/* Timer */}
            <div className="flex items-center justify-center">
                <FlipDigit value={timeLeft.days} label="Days" />
                <Separator />
                <FlipDigit value={timeLeft.hours} label="Hours" />
                <Separator />
                <FlipDigit value={timeLeft.minutes} label="Minutes" />
                <Separator />
                <FlipDigit value={timeLeft.seconds} label="Seconds" />
            </div>

            {/* Notify Button */}
            <motion.div
                className="flex justify-center mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255, 59, 16, 0.5)' }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 px-6 py-3 rounded-xl font-bold tracking-widest text-xs uppercase text-white border border-white/20"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                >
                    <Bell size={16} />
                    Notify Me
                </motion.button>
            </motion.div>
        </motion.div>
    );
};
