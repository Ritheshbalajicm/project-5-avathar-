import { useState, useCallback, useRef, useEffect } from 'react';

// Audio URLs - Using free ambient sounds
const SOUNDS = {
    ambient: 'https://assets.mixkit.co/music/preview/mixkit-deep-space-atmosphere-1847.mp3',
    hover: 'https://assets.mixkit.co/sfx/preview/mixkit-sci-fi-click-900.mp3',
    click: 'https://assets.mixkit.co/sfx/preview/mixkit-select-click-1109.mp3'
};

export const useAudio = () => {
    const [isMuted, setIsMuted] = useState(true);
    const [isLoaded, setIsLoaded] = useState(false);
    const ambientRef = useRef(null);
    const hoverRef = useRef(null);
    const clickRef = useRef(null);

    // Initialize audio on first user interaction
    const initAudio = useCallback(() => {
        if (isLoaded) return;

        ambientRef.current = new Audio(SOUNDS.ambient);
        ambientRef.current.loop = true;
        ambientRef.current.volume = 0.3;

        hoverRef.current = new Audio(SOUNDS.hover);
        hoverRef.current.volume = 0.2;

        clickRef.current = new Audio(SOUNDS.click);
        clickRef.current.volume = 0.3;

        setIsLoaded(true);
    }, [isLoaded]);

    const toggleMute = useCallback(() => {
        initAudio();
        setIsMuted(prev => {
            const newMuted = !prev;
            if (ambientRef.current) {
                if (newMuted) {
                    ambientRef.current.pause();
                } else {
                    ambientRef.current.play().catch(() => { });
                }
            }
            return newMuted;
        });
    }, [initAudio]);

    const playHover = useCallback(() => {
        if (!isMuted && hoverRef.current) {
            hoverRef.current.currentTime = 0;
            hoverRef.current.play().catch(() => { });
        }
    }, [isMuted]);

    const playClick = useCallback(() => {
        if (!isMuted && clickRef.current) {
            clickRef.current.currentTime = 0;
            clickRef.current.play().catch(() => { });
        }
    }, [isMuted]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (ambientRef.current) {
                ambientRef.current.pause();
                ambientRef.current = null;
            }
        };
    }, []);

    return { isMuted, toggleMute, playHover, playClick, initAudio };
};
