import React from 'react';
import { motion } from 'framer-motion';

// Animated fire divider
export const FireDivider = ({ className = '' }) => (
    <div className={`relative h-24 overflow-hidden ${className}`}>
        {/* Gradient line */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-magma-red/50 to-transparent" />

        {/* Center fire icon */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                    background: 'radial-gradient(circle, rgba(255, 59, 16, 0.2) 0%, transparent 70%)'
                }}
            >
                <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="w-8 h-8 border border-magma-red/30 rounded-full"
                />
            </motion.div>
        </div>

        {/* Floating particles */}
        {[...Array(5)].map((_, i) => (
            <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-magma-red"
                style={{
                    left: `${20 + i * 15}%`,
                    top: '50%'
                }}
                animate={{
                    y: [-20, 20, -20],
                    opacity: [0.3, 0.8, 0.3]
                }}
                transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.2
                }}
            />
        ))}
    </div>
);

// Wave divider
export const WaveDivider = ({ flip = false, color = '#0a0a0c', className = '' }) => (
    <div className={`relative w-full overflow-hidden ${flip ? 'rotate-180' : ''} ${className}`}>
        <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="w-full h-16 md:h-24"
        >
            <motion.path
                d="M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 L1200,120 L0,120 Z"
                fill={color}
                initial={{ d: "M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 L1200,120 L0,120 Z" }}
                animate={{
                    d: [
                        "M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 L1200,120 L0,120 Z",
                        "M0,60 C200,20 400,100 600,60 C800,20 1000,100 1200,60 L1200,120 L0,120 Z",
                        "M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 L1200,120 L0,120 Z"
                    ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
        </svg>
    </div>
);

// Glowing orb separator
export const OrbDivider = ({ className = '' }) => (
    <div className={`relative py-16 flex items-center justify-center ${className}`}>
        {/* Line */}
        <div className="absolute left-0 right-0 h-px top-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Orb */}
        <motion.div
            className="relative z-10"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
        >
            <div
                className="w-20 h-20 rounded-full"
                style={{
                    background: 'radial-gradient(circle, rgba(255, 59, 16, 0.3) 0%, rgba(255, 59, 16, 0.1) 40%, transparent 70%)',
                    boxShadow: '0 0 60px rgba(255, 59, 16, 0.3)'
                }}
            />
            <motion.div
                className="absolute inset-2 rounded-full border border-magma-red/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
                className="absolute inset-4 rounded-full border border-white/10"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-magma-red" />
            </div>
        </motion.div>
    </div>
);

// Particle stream divider
export const ParticleStream = ({ className = '' }) => {
    const particles = [...Array(20)].map((_, i) => ({
        id: i,
        size: 2 + Math.random() * 3,
        duration: 3 + Math.random() * 2,
        delay: Math.random() * 3,
        startX: Math.random() * 100
    }));

    return (
        <div className={`relative h-20 overflow-hidden ${className}`}>
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full"
                    style={{
                        width: p.size,
                        height: p.size,
                        left: `${p.startX}%`,
                        background: `rgba(255, ${59 + Math.random() * 100}, ${16 + Math.random() * 50}, ${0.5 + Math.random() * 0.5})`
                    }}
                    animate={{
                        x: ['0%', '100%'],
                        y: [0, Math.sin(p.id) * 10, 0],
                        opacity: [0, 1, 0]
                    }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        repeat: Infinity,
                        ease: 'linear'
                    }}
                />
            ))}
        </div>
    );
};
