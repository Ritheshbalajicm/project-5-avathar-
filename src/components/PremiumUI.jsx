import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, X, Flame, Sparkles } from 'lucide-react';

// Animated logo with effects
export const AnimatedLogo = ({ size = 'md', className = '' }) => {
    const sizes = {
        sm: 'text-2xl',
        md: 'text-4xl',
        lg: 'text-6xl',
        xl: 'text-8xl'
    };

    return (
        <motion.div
            className={`relative inline-block ${className}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
        >
            {/* Glow effect */}
            <motion.div
                className="absolute inset-0 blur-2xl"
                style={{
                    background: 'radial-gradient(circle, rgba(255, 59, 16, 0.4) 0%, transparent 70%)'
                }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
            />

            <div className="relative">
                <motion.h1
                    className={`font-bold text-white ${sizes[size]}`}
                    style={{
                        fontFamily: "'Cinzel Decorative', serif",
                        textShadow: '0 0 40px rgba(255, 59, 16, 0.3)'
                    }}
                    animate={{
                        textShadow: [
                            '0 0 40px rgba(255, 59, 16, 0.3)',
                            '0 0 60px rgba(255, 59, 16, 0.5)',
                            '0 0 40px rgba(255, 59, 16, 0.3)'
                        ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    AVATAR
                </motion.h1>
                <motion.p
                    className="text-center tracking-[0.5em] font-bold"
                    style={{ color: '#ff3b10' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    FIRE & ASH
                </motion.p>
            </div>
        </motion.div>
    );
};

// Tooltip component
export const Tooltip = ({ children, content, position = 'top' }) => {
    const [isVisible, setIsVisible] = useState(false);

    const positions = {
        top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
        bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
        left: 'right-full top-1/2 -translate-y-1/2 mr-2',
        right: 'left-full top-1/2 -translate-y-1/2 ml-2'
    };

    return (
        <div
            className="relative inline-block"
            onMouseEnter={() => setIsVisible(true)}
            onMouseLeave={() => setIsVisible(false)}
        >
            {children}
            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className={`absolute ${positions[position]} z-50 px-3 py-2 text-xs font-medium text-white rounded-lg whitespace-nowrap`}
                        style={{
                            background: 'linear-gradient(145deg, rgba(20, 20, 24, 0.95), rgba(10, 10, 12, 0.98))',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
                        }}
                    >
                        {content}
                        {/* Arrow */}
                        <div
                            className={`absolute w-2 h-2 rotate-45 ${position === 'top' ? 'bottom-[-4px] left-1/2 -translate-x-1/2' :
                                    position === 'bottom' ? 'top-[-4px] left-1/2 -translate-x-1/2' :
                                        position === 'left' ? 'right-[-4px] top-1/2 -translate-y-1/2' :
                                            'left-[-4px] top-1/2 -translate-y-1/2'
                                }`}
                            style={{
                                background: 'rgba(20, 20, 24, 0.95)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderTop: position === 'bottom' ? 'none' : undefined,
                                borderLeft: position === 'right' ? 'none' : undefined
                            }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Notification toast
export const Toast = ({ message, type = 'info', isVisible, onClose }) => {
    const types = {
        info: { bg: 'bg-accent-blue/20', border: 'border-accent-blue/50', icon: Sparkles, color: 'text-accent-blue' },
        success: { bg: 'bg-green-500/20', border: 'border-green-500/50', icon: Sparkles, color: 'text-green-500' },
        warning: { bg: 'bg-amber-500/20', border: 'border-amber-500/50', icon: Flame, color: 'text-amber-500' },
        error: { bg: 'bg-red-500/20', border: 'border-red-500/50', icon: X, color: 'text-red-500' }
    };

    const config = types[type];
    const Icon = config.icon;

    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(onClose, 4000);
            return () => clearTimeout(timer);
        }
    }, [isVisible, onClose]);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, x: '-50%' }}
                    exit={{ opacity: 0, y: 50, x: '-50%' }}
                    className={`fixed bottom-8 left-1/2 z-[200] flex items-center gap-3 px-6 py-4 rounded-xl backdrop-blur-xl ${config.bg} border ${config.border}`}
                >
                    <Icon size={18} className={config.color} />
                    <span className="text-white font-medium">{message}</span>
                    <button onClick={onClose} className="ml-2 text-white/50 hover:text-white">
                        <X size={16} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

// Skeleton loader
export const Skeleton = ({ className = '', variant = 'text' }) => {
    const variants = {
        text: 'h-4 rounded',
        title: 'h-8 rounded',
        circle: 'rounded-full',
        card: 'rounded-2xl',
        image: 'rounded-xl aspect-video'
    };

    return (
        <motion.div
            className={`bg-white/5 ${variants[variant]} ${className}`}
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
        />
    );
};

// Animated counter
export const AnimatedCounter = ({ value, duration = 2, className = '' }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime;
        let animationFrame;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);

            setCount(Math.floor(progress * value));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrame);
    }, [value, duration]);

    return <span className={className}>{count.toLocaleString()}</span>;
};

// Glowing badge
export const GlowBadge = ({ children, color = 'magma', className = '' }) => {
    const colors = {
        magma: { bg: 'bg-magma-red/20', border: 'border-magma-red/50', text: 'text-magma-red', glow: 'rgba(255, 59, 16, 0.3)' },
        blue: { bg: 'bg-accent-blue/20', border: 'border-accent-blue/50', text: 'text-accent-blue', glow: 'rgba(0, 229, 255, 0.3)' },
        purple: { bg: 'bg-purple-500/20', border: 'border-purple-500/50', text: 'text-purple-400', glow: 'rgba(168, 85, 247, 0.3)' },
        gold: { bg: 'bg-amber-500/20', border: 'border-amber-500/50', text: 'text-amber-400', glow: 'rgba(245, 158, 11, 0.3)' }
    };

    const config = colors[color];

    return (
        <motion.span
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${config.bg} ${config.border} border ${config.text} ${className}`}
            animate={{ boxShadow: [`0 0 20px ${config.glow}`, `0 0 30px ${config.glow}`, `0 0 20px ${config.glow}`] }}
            transition={{ duration: 2, repeat: Infinity }}
        >
            {children}
        </motion.span>
    );
};
