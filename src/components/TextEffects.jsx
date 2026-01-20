import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

export const TypewriterText = ({
    text,
    speed = 50,
    delay = 0,
    className = '',
    onComplete,
    cursor = true,
    cursorChar = '|'
}) => {
    const [displayedText, setDisplayedText] = useState('');
    const [isComplete, setIsComplete] = useState(false);
    const [showCursor, setShowCursor] = useState(true);

    useEffect(() => {
        setDisplayedText('');
        setIsComplete(false);

        const timeout = setTimeout(() => {
            let currentIndex = 0;

            const interval = setInterval(() => {
                if (currentIndex < text.length) {
                    setDisplayedText(text.slice(0, currentIndex + 1));
                    currentIndex++;
                } else {
                    clearInterval(interval);
                    setIsComplete(true);
                    onComplete?.();
                }
            }, speed);

            return () => clearInterval(interval);
        }, delay);

        return () => clearTimeout(timeout);
    }, [text, speed, delay, onComplete]);

    // Blinking cursor
    useEffect(() => {
        if (!cursor) return;

        const cursorInterval = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 530);

        return () => clearInterval(cursorInterval);
    }, [cursor]);

    return (
        <span className={className}>
            {displayedText}
            {cursor && !isComplete && (
                <motion.span
                    animate={{ opacity: showCursor ? 1 : 0 }}
                    className="text-magma-red"
                >
                    {cursorChar}
                </motion.span>
            )}
        </span>
    );
};

export const ScrambleText = ({
    text,
    duration = 1500,
    delay = 0,
    className = '',
    chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+{}|:<>?'
}) => {
    const [displayedText, setDisplayedText] = useState(text);
    const [isAnimating, setIsAnimating] = useState(false);

    const scramble = useCallback(() => {
        setIsAnimating(true);
        const originalText = text;
        const iterations = Math.ceil(duration / 50);
        let currentIteration = 0;

        const interval = setInterval(() => {
            const progress = currentIteration / iterations;

            const scrambled = originalText
                .split('')
                .map((char, index) => {
                    if (char === ' ') return ' ';
                    if (index < originalText.length * progress) {
                        return originalText[index];
                    }
                    return chars[Math.floor(Math.random() * chars.length)];
                })
                .join('');

            setDisplayedText(scrambled);
            currentIteration++;

            if (currentIteration >= iterations) {
                clearInterval(interval);
                setDisplayedText(originalText);
                setIsAnimating(false);
            }
        }, 50);

        return () => clearInterval(interval);
    }, [text, duration, chars]);

    useEffect(() => {
        const timeout = setTimeout(scramble, delay);
        return () => clearTimeout(timeout);
    }, [scramble, delay]);

    return (
        <motion.span
            className={className}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            {displayedText}
        </motion.span>
    );
};

export const GlitchText = ({ text, className = '', intensity = 'medium' }) => {
    const intensityValues = {
        low: { chance: 0.02, duration: 100 },
        medium: { chance: 0.05, duration: 150 },
        high: { chance: 0.1, duration: 200 }
    };

    const { chance, duration } = intensityValues[intensity];
    const [isGlitching, setIsGlitching] = useState(false);

    useEffect(() => {
        const glitchInterval = setInterval(() => {
            if (Math.random() < chance) {
                setIsGlitching(true);
                setTimeout(() => setIsGlitching(false), duration);
            }
        }, 100);

        return () => clearInterval(glitchInterval);
    }, [chance, duration]);

    return (
        <span className={`relative inline-block ${className}`}>
            <span className="relative z-10">{text}</span>

            {isGlitching && (
                <>
                    <span
                        className="absolute inset-0 text-cyan-400"
                        style={{
                            clipPath: `inset(${Math.random() * 100}% 0 ${Math.random() * 100}% 0)`,
                            transform: `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`
                        }}
                    >
                        {text}
                    </span>
                    <span
                        className="absolute inset-0 text-red-500"
                        style={{
                            clipPath: `inset(${Math.random() * 100}% 0 ${Math.random() * 100}% 0)`,
                            transform: `translate(${Math.random() * -4 + 2}px, ${Math.random() * -4 + 2}px)`
                        }}
                    >
                        {text}
                    </span>
                </>
            )}
        </span>
    );
};
