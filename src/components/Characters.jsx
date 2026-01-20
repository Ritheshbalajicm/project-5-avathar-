import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Zap, Shield, Heart, Flame, Eye } from 'lucide-react';

const characters = [
    {
        name: 'Jake Sully',
        role: 'Toruk Makto',
        img: '/assets/jake_ash.png',
        stats: { strength: 95, agility: 88, spirit: 92 },
        quote: "I am Toruk Makto. I will not let you destroy our home."
    },
    {
        name: 'Varang',
        role: 'Ash Leader',
        img: '/assets/varang_ash.png',
        stats: { strength: 98, agility: 75, spirit: 85 },
        quote: "The fire cleanses. The ash remains. We are eternal."
    },
    {
        name: 'Neytiri',
        role: 'Tsahìk',
        img: '/assets/neytiri_ash.png',
        stats: { strength: 82, agility: 96, spirit: 100 },
        quote: "Eywa has heard you. Now you must listen to her."
    }
];

const StatBar = ({ icon: Icon, value, colorClass }) => (
    <div className="flex items-center gap-3">
        <Icon size={14} className={colorClass} />
        <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
                className={`h-full rounded-full transition-all duration-500 ${colorClass.replace('text-', 'bg-')}`}
                style={{ width: `${value}%` }}
            />
        </div>
        <span className="text-[10px] text-white/50 font-mono w-8">{value}%</span>
    </div>
);

export const Characters = ({ onCompareClick }) => {
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(null);

    return (
        <section id="characters" className="py-24 relative" style={{ backgroundColor: '#030304' }}>
            <div className="max-w-6xl mx-auto px-6 md:px-8 relative">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-12">
                    <SectionHeading subtitle="THE WARRIORS">Characters</SectionHeading>
                    <motion.button
                        onClick={onCompareClick}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="self-start md:self-auto px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-bold uppercase tracking-widest hover:border-magma-red transition-colors flex items-center gap-2"
                    >
                        <Eye size={14} />
                        Compare Stats
                    </motion.button>
                </div>

                {/* Character Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                    {characters.map((char, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.4 }}
                            onMouseEnter={() => setHoveredIndex(i)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            onClick={() => setSelectedIndex(selectedIndex === i ? null : i)}
                            className="group cursor-pointer"
                        >
                            <motion.div
                                whileHover={{ y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="relative"
                            >
                                {/* Image Container */}
                                <div className={`relative aspect-[3/4] rounded-2xl overflow-hidden border-2 transition-all duration-300 ${hoveredIndex === i ? 'border-magma-red/50 shadow-[0_0_40px_rgba(255,59,16,0.3)]' : 'border-white/5'}`}>
                                    <img
                                        src={char.img}
                                        alt={char.name}
                                        className={`w-full h-full object-cover transition-transform duration-500 ${hoveredIndex === i ? 'scale-110' : 'scale-100'}`}
                                        loading="lazy"
                                    />

                                    {/* Overlays */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-volcanic-black via-volcanic-black/30 to-transparent" />

                                    {/* Corner accent */}
                                    <div className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center bg-black/50 backdrop-blur-sm border border-white/10">
                                        <Flame size={14} className="text-magma-red" />
                                    </div>

                                    {/* Stats Overlay */}
                                    <div className={`absolute bottom-0 left-0 right-0 p-5 space-y-3 transition-all duration-300 ${hoveredIndex === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent backdrop-blur-sm" />
                                        <div className="relative space-y-2">
                                            <StatBar icon={Shield} value={char.stats.strength} colorClass="text-magma-red" />
                                            <StatBar icon={Zap} value={char.stats.agility} colorClass="text-accent-blue" />
                                            <StatBar icon={Heart} value={char.stats.spirit} colorClass="text-purple-400" />
                                        </div>
                                    </div>

                                    {/* Quote on click */}
                                    <AnimatePresence>
                                        {selectedIndex === i && (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                className="absolute inset-0 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
                                            >
                                                <p className="text-white/90 text-center italic font-serif text-lg leading-relaxed">
                                                    "{char.quote}"
                                                </p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Character Info */}
                                <div className="mt-5 text-center">
                                    <span className="inline-block text-magma-red text-xs font-bold uppercase tracking-[0.2em] mb-1">
                                        {char.role}
                                    </span>
                                    <h3
                                        className="text-white text-2xl font-bold"
                                        style={{ fontFamily: "'Cinzel Decorative', serif" }}
                                    >
                                        {char.name}
                                    </h3>
                                    <p className={`text-white/30 text-xs mt-2 transition-opacity duration-300 ${hoveredIndex === i ? 'opacity-100' : 'opacity-0'}`}>
                                        Click to see quote
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
