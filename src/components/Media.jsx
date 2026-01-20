import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Maximize2, X, Heart, Download, Share2 } from 'lucide-react';

const mediaItems = [
    {
        title: 'The Volcanic Spire',
        img: '/assets/hero_v2.png',
        span: 'md:col-span-2 md:row-span-2',
        description: 'The heart of the Ash People\'s territory',
        likes: 12453
    },
    {
        title: 'Deep Core Reefs',
        img: '/assets/media_underwater.png',
        span: '',
        description: 'Bioluminescent underwater caverns',
        likes: 8921
    },
    {
        title: 'Ash Settlements',
        img: '/assets/media_village.png',
        span: '',
        description: 'Where fire and life coexist',
        likes: 6734
    },
    {
        title: 'Bioluminescent Craters',
        img: '/assets/world_v2.png',
        span: '',
        description: 'Nature\'s volcanic light show',
        likes: 9456
    },
    {
        title: 'The Silent Watcher',
        img: '/assets/varang_ash.png',
        span: '',
        description: 'Varang of the Ash People',
        likes: 15678
    },
];

export const Media = () => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [likedImages, setLikedImages] = useState(new Set());

    const toggleLike = (index, e) => {
        e.stopPropagation();
        setLikedImages(prev => {
            const newSet = new Set(prev);
            if (newSet.has(index)) {
                newSet.delete(index);
            } else {
                newSet.add(index);
            }
            return newSet;
        });
    };

    return (
        <section id="media" className="py-24 relative overflow-hidden" style={{ backgroundColor: '#030304' }}>
            {/* Animated background orbs */}
            <motion.div
                className="absolute top-1/4 -left-20 w-40 h-40 rounded-full blur-[100px]"
                style={{ background: 'rgba(255, 59, 16, 0.15)' }}
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, 30, 0]
                }}
                transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
                className="absolute bottom-1/4 -right-20 w-60 h-60 rounded-full blur-[120px]"
                style={{ background: 'rgba(0, 229, 255, 0.1)' }}
                animate={{
                    scale: [1.2, 1, 1.2],
                    x: [0, -30, 0]
                }}
                transition={{ duration: 10, repeat: Infinity }}
            />

            <div className="max-w-6xl mx-auto px-6 md:px-8 relative">
                <SectionHeading subtitle="VISUALS" centered>Gallery</SectionHeading>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-12">
                    {mediaItems.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            onClick={() => setSelectedImage(i)}
                            className={`relative rounded-xl overflow-hidden group cursor-pointer ${item.span}`}
                            style={{ perspective: '1000px' }}
                        >
                            {/* 3D Flip Card Effect */}
                            <motion.div
                                className={`relative ${item.span ? 'aspect-square' : 'aspect-[4/5]'}`}
                                animate={{
                                    rotateY: hoveredIndex === i ? 5 : 0,
                                    rotateX: hoveredIndex === i ? -5 : 0,
                                    scale: hoveredIndex === i ? 1.02 : 1
                                }}
                                transition={{ duration: 0.4 }}
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                {/* Image */}
                                <motion.img
                                    src={item.img}
                                    alt={item.title}
                                    className="w-full h-full object-cover"
                                    animate={{
                                        scale: hoveredIndex === i ? 1.15 : 1
                                    }}
                                    transition={{ duration: 0.7 }}
                                />

                                {/* Gradient Overlay */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"
                                    animate={{ opacity: hoveredIndex === i ? 1 : 0.5 }}
                                />

                                {/* Shine Effect */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent"
                                    initial={{ x: '-100%', y: '-100%' }}
                                    animate={hoveredIndex === i ? { x: '100%', y: '100%' } : { x: '-100%', y: '-100%' }}
                                    transition={{ duration: 0.8 }}
                                />

                                {/* Content */}
                                <motion.div
                                    className="absolute bottom-0 left-0 right-0 p-4"
                                    animate={{
                                        y: hoveredIndex === i ? 0 : 20,
                                        opacity: hoveredIndex === i ? 1 : 0
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <h4 className="text-white font-bold text-sm md:text-base mb-1">{item.title}</h4>
                                    <p className="text-white/60 text-xs hidden md:block">{item.description}</p>
                                </motion.div>

                                {/* Action buttons */}
                                <motion.div
                                    className="absolute top-3 right-3 flex gap-2"
                                    animate={{
                                        opacity: hoveredIndex === i ? 1 : 0,
                                        y: hoveredIndex === i ? 0 : -10
                                    }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={(e) => toggleLike(i, e)}
                                        className={`p-2 rounded-full backdrop-blur-md border transition-colors ${likedImages.has(i)
                                                ? 'bg-magma-red border-magma-red'
                                                : 'bg-black/50 border-white/20 hover:border-magma-red'
                                            }`}
                                    >
                                        <Heart
                                            size={14}
                                            className={likedImages.has(i) ? 'text-white fill-white' : 'text-white'}
                                        />
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={(e) => e.stopPropagation()}
                                        className="p-2 rounded-full bg-black/50 backdrop-blur-md border border-white/20 hover:border-magma-red transition-colors"
                                    >
                                        <Maximize2 size={14} className="text-white" />
                                    </motion.button>
                                </motion.div>

                                {/* Like count */}
                                <motion.div
                                    className="absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm"
                                    animate={{
                                        opacity: hoveredIndex === i ? 1 : 0
                                    }}
                                >
                                    <Heart size={12} className="text-magma-red" fill="#ff3b10" />
                                    <span className="text-xs text-white/80">
                                        {(item.likes + (likedImages.has(i) ? 1 : 0)).toLocaleString()}
                                    </span>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-4"
                        style={{ backgroundColor: 'rgba(0, 0, 0, 0.95)' }}
                        onClick={() => setSelectedImage(null)}
                    >
                        {/* Close button */}
                        <motion.button
                            initial={{ opacity: 0, rotate: -90 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            exit={{ opacity: 0, rotate: 90 }}
                            transition={{ delay: 0.2 }}
                            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-magma-red transition-colors"
                            onClick={() => setSelectedImage(null)}
                        >
                            <X size={24} />
                        </motion.button>

                        {/* Image with 3D entrance */}
                        <motion.div
                            initial={{ scale: 0.5, rotateY: -30, opacity: 0 }}
                            animate={{ scale: 1, rotateY: 0, opacity: 1 }}
                            exit={{ scale: 0.5, rotateY: 30, opacity: 0 }}
                            transition={{ type: 'spring', damping: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative max-w-4xl w-full"
                            style={{ perspective: '1000px' }}
                        >
                            <img
                                src={mediaItems[selectedImage].img}
                                alt={mediaItems[selectedImage].title}
                                className="w-full max-h-[80vh] object-contain rounded-2xl"
                            />

                            {/* Info panel */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent rounded-b-2xl"
                            >
                                <h3 className="text-2xl font-bold text-white mb-2">
                                    {mediaItems[selectedImage].title}
                                </h3>
                                <p className="text-white/60">
                                    {mediaItems[selectedImage].description}
                                </p>
                                <div className="flex gap-3 mt-4">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleLike(selectedImage, e);
                                        }}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${likedImages.has(selectedImage)
                                                ? 'bg-magma-red text-white'
                                                : 'bg-white/10 text-white hover:bg-white/20'
                                            }`}
                                    >
                                        <Heart
                                            size={16}
                                            className={likedImages.has(selectedImage) ? 'fill-white' : ''}
                                        />
                                        {likedImages.has(selectedImage) ? 'Liked' : 'Like'}
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                                    >
                                        <Share2 size={16} />
                                        Share
                                    </motion.button>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors"
                                    >
                                        <Download size={16} />
                                        Download
                                    </motion.button>
                                </div>
                            </motion.div>
                        </motion.div>

                        {/* Navigation hint */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="absolute bottom-6 text-white/40 text-sm"
                        >
                            Click anywhere to close
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};
