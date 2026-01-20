import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export const TrailerLightbox = ({ isOpen, onClose }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[600] flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <div className="absolute inset-0 bg-black/95" />

                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-white/10"
                        style={{ backgroundColor: '#030304' }}
                    >
                        {/* YouTube Embed - Avatar: Fire and Ash Official Trailer */}
                        <iframe
                            src="https://www.youtube.com/embed/nb_fFj_0rq8?autoplay=1&rel=0&modestbranding=1"
                            title="Avatar: Fire & Ash - Official Trailer"
                            className="w-full h-full"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />

                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/70 backdrop-blur-md flex items-center justify-center text-white hover:bg-black transition-colors z-10"
                        >
                            <X size={20} />
                        </button>

                        {/* Title Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent pointer-events-none">
                            <p className="text-magma-red text-xs font-bold tracking-[0.3em] uppercase">Official Trailer</p>
                            <h4 className="text-white font-cinematic text-lg tracking-wider">AVATAR: FIRE & ASH</h4>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
