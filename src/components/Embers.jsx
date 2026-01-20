import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export const Embers = () => {
    const embers = useMemo(() => Array.from({ length: 35 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: Math.random() * 8,
        duration: 8 + Math.random() * 12,
        size: 2 + Math.random() * 5,
        opacity: 0.4 + Math.random() * 0.6,
        wobble: 30 + Math.random() * 40
    })), []);

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {embers.map((ember) => (
                <motion.div
                    key={ember.id}
                    initial={{
                        bottom: -20,
                        left: ember.left,
                        opacity: 0,
                        scale: 0.5
                    }}
                    animate={{
                        bottom: '110%',
                        opacity: [0, ember.opacity, ember.opacity, 0],
                        x: [0, ember.wobble, -ember.wobble, 0],
                        scale: [0.5, 1, 1.2, 0.8]
                    }}
                    transition={{
                        duration: ember.duration,
                        delay: ember.delay,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute rounded-full"
                    style={{
                        width: ember.size,
                        height: ember.size,
                        background: `radial-gradient(circle, #ff6b35 0%, #ff3b10 50%, transparent 100%)`,
                        boxShadow: `0 0 ${ember.size * 2}px ${ember.size}px rgba(255, 59, 16, 0.3)`
                    }}
                />
            ))}

            {/* Ash Particles - slower, darker, falling */}
            {Array.from({ length: 15 }, (_, i) => (
                <motion.div
                    key={`ash-${i}`}
                    initial={{
                        top: -10,
                        left: `${Math.random() * 100}%`,
                        opacity: 0,
                        rotate: 0
                    }}
                    animate={{
                        top: '110%',
                        opacity: [0, 0.3, 0.3, 0],
                        rotate: [0, 180, 360],
                        x: [0, 20 + Math.random() * 30, -20 - Math.random() * 30, 0]
                    }}
                    transition={{
                        duration: 15 + Math.random() * 10,
                        delay: Math.random() * 10,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="absolute"
                    style={{
                        width: 3 + Math.random() * 4,
                        height: 1 + Math.random() * 2,
                        backgroundColor: 'rgba(100, 100, 100, 0.6)',
                        borderRadius: '50%'
                    }}
                />
            ))}
        </div>
    );
};
