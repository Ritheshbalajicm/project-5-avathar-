import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Maximize2, X } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const fanArts = [
    {
        id: 1,
        title: 'Volcanic Warrior',
        artist: 'Digital Dreams',
        image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&h=800&fit=crop',
        likes: 2847
    },
    {
        id: 2,
        title: 'Ash People Rising',
        artist: 'Pandora Arts',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&h=800&fit=crop',
        likes: 3156
    },
    {
        id: 3,
        title: 'Fire & Spirit',
        artist: 'NeonNavi',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1200&h=800&fit=crop&crop=faces',
        likes: 1923
    },
    {
        id: 4,
        title: 'The Gathering Storm',
        artist: 'EywaVision',
        image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=1200&h=800&fit=crop',
        likes: 4201
    },
    {
        id: 5,
        title: 'Magma Dreams',
        artist: 'VolcanicArt',
        image: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=1200&h=800&fit=crop',
        likes: 2654
    }
];

export const FanArtGallery = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [lightboxOpen, setLightboxOpen] = useState(false);

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % fanArts.length);
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + fanArts.length) % fanArts.length);

    return (
        <section className="py-24 relative overflow-hidden" style={{ backgroundColor: '#030304' }}>
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                <SectionHeading subtitle="COMMUNITY" centered>
                    Fan Creations
                </SectionHeading>

                <div className="mt-12 relative">
                    {/* Main Featured Image */}
                    <motion.div
                        className="relative aspect-[16/9] md:aspect-[2.5/1] rounded-3xl overflow-hidden mb-6 group"
                        whileHover={{ scale: 1.01 }}
                        transition={{ duration: 0.3 }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, scale: 1.05 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.4 }}
                                className="absolute inset-0"
                            >
                                <img
                                    src={fanArts[currentIndex].image}
                                    alt={fanArts[currentIndex].title}
                                    className="w-full h-full object-contain bg-black/50"
                                    loading="lazy"
                                />

                                {/* Overlays */}
                                <div className="absolute inset-0 bg-gradient-to-t from-volcanic-black via-transparent to-transparent" />
                                <div className="absolute inset-0 bg-gradient-to-r from-volcanic-black/50 via-transparent to-volcanic-black/50" />

                                {/* Info overlay */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="absolute bottom-8 left-8 right-8"
                                >
                                    <div className="w-12 h-0.5 bg-magma-red mb-4" />
                                    <h3
                                        className="text-3xl md:text-5xl font-bold text-white mb-2"
                                        style={{ fontFamily: "'Cinzel Decorative', serif" }}
                                    >
                                        {fanArts[currentIndex].title}
                                    </h3>
                                    <div className="flex items-center gap-4">
                                        <span className="text-white/70">
                                            by <span className="text-white font-medium">{fanArts[currentIndex].artist}</span>
                                        </span>
                                        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-white/10">
                                            <Star size={14} fill="#ff3b10" className="text-magma-red" />
                                            <span className="text-magma-red font-bold">{fanArts[currentIndex].likes.toLocaleString()}</span>
                                        </span>
                                    </div>
                                </motion.div>

                                {/* Expand button */}
                                <button
                                    onClick={() => setLightboxOpen(true)}
                                    className="absolute top-6 right-6 p-3 rounded-xl bg-black/50 border border-white/20 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-magma-red"
                                >
                                    <Maximize2 size={20} />
                                </button>
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation Buttons */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/60 border border-white/20 text-white backdrop-blur-md z-10 hover:bg-magma-red hover:border-magma-red transition-colors"
                        >
                            <ChevronLeft size={24} />
                        </button>

                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-black/60 border border-white/20 text-white backdrop-blur-md z-10 hover:bg-magma-red hover:border-magma-red transition-colors"
                        >
                            <ChevronRight size={24} />
                        </button>

                        {/* Progress bar */}
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
                            <motion.div
                                className="h-full bg-gradient-to-r from-magma-red to-ember-orange"
                                initial={{ width: 0 }}
                                animate={{ width: `${((currentIndex + 1) / fanArts.length) * 100}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>
                    </motion.div>

                    {/* Thumbnails */}
                    <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
                        {fanArts.map((art, index) => (
                            <button
                                key={art.id}
                                onClick={() => setCurrentIndex(index)}
                                className={`relative flex-shrink-0 w-36 h-24 rounded-xl overflow-hidden border-2 transition-all hover:scale-105 ${currentIndex === index
                                        ? 'border-magma-red shadow-[0_0_20px_rgba(255,59,16,0.4)]'
                                        : 'border-white/10 hover:border-white/30'
                                    }`}
                            >
                                <img
                                    src={art.image}
                                    alt={art.title}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                                {currentIndex !== index && (
                                    <div className="absolute inset-0 bg-black/50 hover:bg-black/30 transition-colors" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Pagination dots */}
                    <div className="flex justify-center gap-2 mt-6">
                        {fanArts.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`h-2 rounded-full transition-all hover:scale-125 ${currentIndex === index ? 'bg-magma-red w-8' : 'bg-white/20 w-2 hover:bg-white/40'
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Submit CTA */}
                <div className="mt-12 text-center">
                    <p className="text-white/50 mb-4">Have your own creation? Share it with the community!</p>
                    <button className="px-8 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-bold text-sm uppercase tracking-widest hover:border-magma-red hover:bg-white/10 transition-colors">
                        Submit Your Art
                    </button>
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
                        style={{ backgroundColor: 'rgba(0, 0, 0, 0.95)' }}
                        onClick={() => setLightboxOpen(false)}
                    >
                        <button
                            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-magma-red transition-colors"
                            onClick={() => setLightboxOpen(false)}
                        >
                            <X size={24} />
                        </button>

                        <motion.img
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            src={fanArts[currentIndex].image}
                            alt={fanArts[currentIndex].title}
                            className="max-w-[90vw] max-h-[85vh] object-contain rounded-2xl"
                            onClick={(e) => e.stopPropagation()}
                        />

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center"
                        >
                            <h3 className="text-2xl font-bold text-white mb-1">{fanArts[currentIndex].title}</h3>
                            <p className="text-white/60">by {fanArts[currentIndex].artist}</p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};
