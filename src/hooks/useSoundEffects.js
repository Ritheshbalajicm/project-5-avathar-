import React, { useCallback, useRef, useEffect } from 'react';

// Sound URLs - using free sounds
const SOUNDS = {
    hover: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
    click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
    success: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
    whoosh: 'https://assets.mixkit.co/active_storage/sfx/209/209-preview.mp3'
};

// Preload sounds for instant playback
const audioCache = {};

const preloadSound = (name, url) => {
    if (typeof window !== 'undefined' && !audioCache[name]) {
        const audio = new Audio(url);
        audio.preload = 'auto';
        audio.volume = 0.3;
        audioCache[name] = audio;
    }
};

// Initialize all sounds
Object.entries(SOUNDS).forEach(([name, url]) => preloadSound(name, url));

export const useSoundEffects = () => {
    const isEnabled = useRef(true);

    const playSound = useCallback((soundName) => {
        if (!isEnabled.current) return;

        try {
            const audio = audioCache[soundName];
            if (audio) {
                audio.currentTime = 0;
                audio.play().catch(() => { }); // Ignore autoplay errors
            }
        } catch (e) {
            // Silently fail if audio doesn't work
        }
    }, []);

    const playHover = useCallback(() => playSound('hover'), [playSound]);
    const playClick = useCallback(() => playSound('click'), [playSound]);
    const playSuccess = useCallback(() => playSound('success'), [playSound]);
    const playWhoosh = useCallback(() => playSound('whoosh'), [playSound]);

    const toggleSound = useCallback(() => {
        isEnabled.current = !isEnabled.current;
        return isEnabled.current;
    }, []);

    return {
        playHover,
        playClick,
        playSuccess,
        playWhoosh,
        toggleSound,
        isEnabled: isEnabled.current
    };
};

// HOC to add sound effects to any component
export const withSoundEffect = (Component, soundType = 'hover') => {
    return React.forwardRef((props, ref) => {
        const { playHover, playClick } = useSoundEffects();

        const handleMouseEnter = (e) => {
            if (soundType === 'hover') playHover();
            props.onMouseEnter?.(e);
        };

        const handleClick = (e) => {
            if (soundType === 'click') playClick();
            props.onClick?.(e);
        };

        return (
            <Component
                {...props}
                ref={ref}
                onMouseEnter={handleMouseEnter}
                onClick={handleClick}
            />
        );
    });
};
