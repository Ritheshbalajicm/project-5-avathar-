import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Volume2, VolumeX, Play, Pause, SkipForward, SkipBack, ChevronUp, ChevronDown } from 'lucide-react';

const TRACKS = [
    {
        title: 'Pandora Awakens',
        artist: 'James Horner Legacy',
        duration: '4:32',
        src: 'https://assets.mixkit.co/music/preview/mixkit-deep-space-atmosphere-1847.mp3'
    },
    {
        title: 'The Fire Within',
        artist: 'Avatar Soundtrack',
        duration: '3:48',
        src: 'https://assets.mixkit.co/music/preview/mixkit-serene-view-443.mp3'
    },
    {
        title: 'Ash People Rising',
        artist: 'Simon Franglen',
        duration: '5:15',
        src: 'https://assets.mixkit.co/music/preview/mixkit-spirit-in-the-woods-139.mp3'
    }
];

const AudioVisualizer = ({ isPlaying }) => {
    const bars = 12;

    return (
        <div className="flex items-end gap-0.5 h-8">
            {Array.from({ length: bars }).map((_, i) => (
                <motion.div
                    key={i}
                    className="w-1 rounded-full"
                    style={{ backgroundColor: '#ff3b10' }}
                    animate={{
                        height: isPlaying ? [8, 16 + Math.random() * 16, 8] : 4,
                        opacity: isPlaying ? [0.5, 1, 0.5] : 0.3
                    }}
                    transition={{
                        duration: 0.4 + Math.random() * 0.3,
                        repeat: Infinity,
                        delay: i * 0.05
                    }}
                />
            ))}
        </div>
    );
};

export const SoundtrackPlayer = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [currentTrack, setCurrentTrack] = useState(0);
    const [progress, setProgress] = useState(0);
    const [volume, setVolume] = useState(0.5);
    const audioRef = useRef(null);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = isMuted ? 0 : volume;
        }
    }, [volume, isMuted]);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.src = TRACKS[currentTrack].src;
            if (isPlaying) {
                audioRef.current.play().catch(() => { });
            }
        }
    }, [currentTrack]);

    const togglePlay = useCallback(() => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(() => { });
        }
        setIsPlaying(!isPlaying);
    }, [isPlaying]);

    const nextTrack = () => {
        setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    };

    const prevTrack = () => {
        setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            const percent = (audioRef.current.currentTime / audioRef.current.duration) * 100;
            setProgress(isNaN(percent) ? 0 : percent);
        }
    };

    const handleTrackEnd = () => {
        nextTrack();
    };

    return (
        <>
            <audio
                ref={audioRef}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleTrackEnd}
            />

            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 2, duration: 0.6 }}
                className="fixed bottom-6 left-6 z-50"
            >
                <motion.div
                    layout
                    className="backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden"
                    style={{
                        background: 'linear-gradient(145deg, rgba(20, 20, 24, 0.95), rgba(10, 10, 12, 0.98))',
                        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(255, 59, 16, 0.1)'
                    }}
                >
                    {/* Minimized View */}
                    <motion.div
                        className="flex items-center gap-4 p-4 cursor-pointer"
                        onClick={() => setIsExpanded(!isExpanded)}
                    >
                        {/* Album Art Placeholder */}
                        <div
                            className="w-12 h-12 rounded-lg flex items-center justify-center"
                            style={{
                                background: 'linear-gradient(135deg, #ff3b10 0%, #ff5722 100%)'
                            }}
                        >
                            <Music size={20} className="text-white" />
                        </div>

                        {/* Track Info */}
                        <div className="flex-1 min-w-[120px]">
                            <p className="text-white font-bold text-sm truncate">
                                {TRACKS[currentTrack].title}
                            </p>
                            <p className="text-white/50 text-xs truncate">
                                {TRACKS[currentTrack].artist}
                            </p>
                        </div>

                        {/* Visualizer */}
                        <AudioVisualizer isPlaying={isPlaying} />

                        {/* Expand Toggle */}
                        <motion.div
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            className="text-white/50"
                        >
                            <ChevronUp size={18} />
                        </motion.div>
                    </motion.div>

                    {/* Expanded View */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="border-t border-white/5"
                            >
                                {/* Progress Bar */}
                                <div className="px-4 pt-4">
                                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full rounded-full"
                                            style={{
                                                width: `${progress}%`,
                                                background: 'linear-gradient(90deg, #ff3b10, #ff9500)'
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Controls */}
                                <div className="flex items-center justify-center gap-4 p-4">
                                    <button
                                        onClick={prevTrack}
                                        className="p-2 text-white/60 hover:text-white transition-colors"
                                    >
                                        <SkipBack size={20} />
                                    </button>

                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={togglePlay}
                                        className="w-12 h-12 rounded-full flex items-center justify-center"
                                        style={{
                                            background: 'linear-gradient(135deg, #ff3b10, #ff5722)'
                                        }}
                                    >
                                        {isPlaying ? (
                                            <Pause size={20} className="text-white" />
                                        ) : (
                                            <Play size={20} className="text-white ml-0.5" />
                                        )}
                                    </motion.button>

                                    <button
                                        onClick={nextTrack}
                                        className="p-2 text-white/60 hover:text-white transition-colors"
                                    >
                                        <SkipForward size={20} />
                                    </button>
                                </div>

                                {/* Volume */}
                                <div className="flex items-center gap-3 px-4 pb-4">
                                    <button
                                        onClick={() => setIsMuted(!isMuted)}
                                        className="text-white/60 hover:text-white transition-colors"
                                    >
                                        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                                    </button>
                                    <input
                                        type="range"
                                        min="0"
                                        max="1"
                                        step="0.1"
                                        value={volume}
                                        onChange={(e) => setVolume(parseFloat(e.target.value))}
                                        className="flex-1 h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
                                        style={{
                                            accentColor: '#ff3b10'
                                        }}
                                    />
                                </div>

                                {/* Track List */}
                                <div className="border-t border-white/5 max-h-32 overflow-y-auto">
                                    {TRACKS.map((track, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentTrack(i)}
                                            className={`w-full flex items-center gap-3 px-4 py-2 hover:bg-white/5 transition-colors ${currentTrack === i ? 'bg-white/5' : ''
                                                }`}
                                        >
                                            <span className={`text-xs ${currentTrack === i ? 'text-magma-red' : 'text-white/40'}`}>
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <span className={`flex-1 text-left text-sm truncate ${currentTrack === i ? 'text-white' : 'text-white/60'
                                                }`}>
                                                {track.title}
                                            </span>
                                            <span className="text-xs text-white/30">{track.duration}</span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>
        </>
    );
};
