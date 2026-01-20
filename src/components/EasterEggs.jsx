import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Konami Code: ↑ ↑ ↓ ↓ ← → ← → B A
const KONAMI_CODE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

export const useEasterEggs = () => {
    const [konamiTriggered, setKonamiTriggered] = useState(false);
    const [secretMessage, setSecretMessage] = useState(null);
    const [sequence, setSequence] = useState([]);

    const triggerSecret = useCallback((message) => {
        setSecretMessage(message);
        setTimeout(() => setSecretMessage(null), 4000);
    }, []);

    useEffect(() => {
        const handleKeyDown = (e) => {
            const newSequence = [...sequence, e.code].slice(-10);
            setSequence(newSequence);

            if (newSequence.join(',') === KONAMI_CODE.join(',')) {
                setKonamiTriggered(true);
                triggerSecret('🎮 KONAMI CODE ACTIVATED! The Ash Guard sees you...');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [sequence, triggerSecret]);

    return { konamiTriggered, secretMessage, triggerSecret };
};

export const EasterEggOverlay = ({ message }) => (
    <AnimatePresence>
        {message && (
            <motion.div
                initial={{ opacity: 0, y: -50, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.8 }}
                className="fixed top-24 left-1/2 -translate-x-1/2 z-[600] px-8 py-4 bg-magma-red/90 backdrop-blur-xl rounded-xl text-white font-bold text-center shadow-[0_0_50px_rgba(255,42,0,0.5)]"
            >
                {message}
            </motion.div>
        )}
    </AnimatePresence>
);

export const SecretPortal = ({ isActive }) => (
    <AnimatePresence>
        {isActive && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 pointer-events-none z-[50] overflow-hidden"
            >
                {/* Rainbow Border Effect */}
                <div className="absolute inset-0 border-4 animate-pulse"
                    style={{
                        borderImage: 'linear-gradient(45deg, #ff2a00, #ff8c00, #00f2ff, #ff2a00) 1',
                        animation: 'border-glow 2s linear infinite'
                    }}
                />

                {/* Floating Na'vi Script */}
                {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: '100vh' }}
                        animate={{
                            opacity: [0, 0.3, 0],
                            y: '-100vh',
                            x: Math.random() * 20 - 10
                        }}
                        transition={{
                            duration: 5 + Math.random() * 5,
                            delay: Math.random() * 3,
                            repeat: Infinity
                        }}
                        className="absolute text-magma-red font-mono text-lg"
                        style={{ left: `${Math.random() * 100}%` }}
                    >
                        {['ᐊ', 'ᐃ', 'ᐅ', 'ᐊ', ' ', 'ᐁ', 'ᐋ', 'ᐱ'][Math.floor(Math.random() * 8)]}
                    </motion.div>
                ))}
            </motion.div>
        )}
    </AnimatePresence>
);
