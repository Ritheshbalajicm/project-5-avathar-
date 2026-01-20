import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../hooks/useAudio';

export const AudioToggle = () => {
    const { isMuted, toggleMute, playClick } = useAudio();

    const handleClick = () => {
        playClick();
        toggleMute();
    };

    return (
        <motion.button
            onClick={handleClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-8 left-8 z-[200] w-14 h-14 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-magma-red/50 transition-all group"
        >
            <AnimatePresence mode="wait">
                {isMuted ? (
                    <motion.div
                        key="muted"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 90 }}
                    >
                        <VolumeX size={20} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="unmuted"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 90 }}
                    >
                        <Volume2 size={20} className="text-magma-red" />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Pulse Ring when playing */}
            {!isMuted && (
                <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 border border-magma-red/30 rounded-full"
                />
            )}

            {/* Tooltip */}
            <span className="absolute left-full ml-4 px-3 py-1 bg-white/10 backdrop-blur-md rounded-lg text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                {isMuted ? 'Enable Audio' : 'Mute'}
            </span>
        </motion.button>
    );
};
