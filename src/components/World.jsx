import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Mountain, Flame, Droplet, Zap, ChevronRight, Sparkles } from 'lucide-react';
import { ParallaxImage } from './ParallaxImage';

const worldFeatures = [
    {
        title: 'Mangkwan Highlands',
        desc: 'Volcanic peaks that pierce the sky, home to creatures adapted to extreme heat.',
        icon: Mountain,
        color: 'bg-magma-red',
        stats: { altitude: '12,000m', temp: '750°K' }
    },
    {
        title: 'Magma Rivers',
        desc: 'Flowing rivers of molten rock that carve through the landscape, creating new terrain.',
        icon: Flame,
        color: 'bg-ember-orange',
        stats: { flow: '45 km/h', length: '2,300 km' }
    },
    {
        title: 'Thermal Oasis',
        desc: 'Hidden geothermal springs where bioluminescent life thrives in heated waters.',
        icon: Droplet,
        color: 'bg-accent-blue',
        stats: { depth: '300m', species: '1,247' }
    },
    {
        title: 'Obsidian Spires',
        desc: 'Towering formations of volcanic glass that resonate with ancient energy.',
        icon: Zap,
        color: 'bg-lava-glow',
        stats: { height: '800m', age: '10M years' }
    }
];

export const World = () => {
    const [activeFeature, setActiveFeature] = useState(0);
    const [hoveredIndex, setHoveredIndex] = useState(null);

    return (
        <section id="world" className="py-24 relative overflow-hidden" style={{ backgroundColor: '#0a0a0c' }}>
            {/* Animated floating particles */}
            <div className="absolute inset-0 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-2 h-2 rounded-full"
                        style={{
                            background: i % 2 === 0 ? '#ff3b10' : '#00e5ff',
                            left: `${15 + i * 15}%`,
                            top: `${20 + (i % 3) * 25}%`
                        }}
                        animate={{
                            y: [0, -30, 0],
                            x: [0, Math.sin(i) * 20, 0],
                            opacity: [0.3, 0.7, 0.3],
                            scale: [1, 1.5, 1]
                        }}
                        transition={{
                            duration: 4 + i,
                            repeat: Infinity,
                            delay: i * 0.5
                        }}
                    />
                ))}
            </div>

            <div className="max-w-7xl mx-auto px-8 relative">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: Image with 3D tilt */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative aspect-square rounded-3xl overflow-hidden group border border-white/10"
                        style={{ perspective: '1000px' }}
                    >
                        <motion.div
                            className="w-full h-full"
                            whileHover={{
                                rotateY: 5,
                                rotateX: -5,
                                scale: 1.02
                            }}
                            transition={{ duration: 0.5 }}
                            style={{ transformStyle: 'preserve-3d' }}
                        >
                            <ParallaxImage
                                src="/assets/world_v2.png"
                                className="brightness-75 group-hover:brightness-100 transition-all duration-1000"
                                alt="World of Pandora"
                                intensity={30}
                            />

                            {/* Pulsing glow overlay */}
                            <motion.div
                                className="absolute inset-0 pointer-events-none"
                                style={{
                                    background: 'radial-gradient(circle at 30% 70%, rgba(255, 59, 16, 0.2) 0%, transparent 50%)'
                                }}
                                animate={{ opacity: [0.3, 0.6, 0.3] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-volcanic-black via-transparent to-transparent" />

                            {/* Floating Stats with animations */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                className="absolute bottom-8 left-8 right-8 flex justify-between text-white"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    className="bg-black/40 backdrop-blur-md rounded-xl px-4 py-3 border border-white/10"
                                >
                                    <span className="text-xs text-white/40 uppercase tracking-widest">Surface Temp</span>
                                    <motion.p
                                        className="text-2xl font-bold text-magma-red"
                                        animate={{
                                            textShadow: ['0 0 10px rgba(255, 59, 16, 0.3)', '0 0 20px rgba(255, 59, 16, 0.6)', '0 0 10px rgba(255, 59, 16, 0.3)']
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                    >
                                        850°K
                                    </motion.p>
                                </motion.div>
                                <motion.div
                                    whileHover={{ scale: 1.1, y: -5 }}
                                    className="bg-black/40 backdrop-blur-md rounded-xl px-4 py-3 border border-white/10 text-right"
                                >
                                    <span className="text-xs text-white/40 uppercase tracking-widest">Volcanic Activity</span>
                                    <p className="text-2xl font-bold text-accent-blue flex items-center justify-end gap-2">
                                        <motion.span
                                            animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
                                            transition={{ duration: 1, repeat: Infinity }}
                                        >
                                            <Sparkles size={16} />
                                        </motion.span>
                                        Active
                                    </p>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Right: Features with flip animation */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <SectionHeading subtitle="EXPLORE">THE WORLD</SectionHeading>
                        </motion.div>

                        <div className="space-y-4 mt-8">
                            {worldFeatures.map((feature, i) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, x: 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.15, duration: 0.5 }}
                                    onMouseEnter={() => setHoveredIndex(i)}
                                    onMouseLeave={() => setHoveredIndex(null)}
                                    onClick={() => setActiveFeature(i)}
                                    className="relative group cursor-pointer"
                                    style={{ perspective: '1000px' }}
                                >
                                    {/* Card with 3D flip effect */}
                                    <motion.div
                                        className={`bg-white/5 backdrop-blur-md p-6 rounded-xl border transition-all ${activeFeature === i ? 'border-magma-red/50' : 'border-white/5 hover:border-white/20'
                                            }`}
                                        animate={{
                                            rotateX: hoveredIndex === i ? 2 : 0,
                                            rotateY: hoveredIndex === i ? -3 : 0,
                                            scale: hoveredIndex === i ? 1.02 : 1,
                                            x: activeFeature === i ? 10 : 0
                                        }}
                                        transition={{ duration: 0.3 }}
                                        style={{ transformStyle: 'preserve-3d' }}
                                    >
                                        {/* Glow effect for active */}
                                        {activeFeature === i && (
                                            <motion.div
                                                className="absolute inset-0 rounded-xl pointer-events-none"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                style={{ boxShadow: '0 0 30px rgba(255, 59, 16, 0.2)' }}
                                            />
                                        )}

                                        <div className="flex items-start gap-5 relative">
                                            {/* Icon with rotation on hover */}
                                            <motion.div
                                                className={`p-3 rounded-lg ${feature.color}`}
                                                animate={{
                                                    rotate: hoveredIndex === i ? 360 : 0
                                                }}
                                                transition={{ duration: 0.5 }}
                                            >
                                                <feature.icon size={24} className="text-white" />
                                            </motion.div>

                                            <div className="flex-1">
                                                <h4 className="text-xl font-bold text-white mb-2 group-hover:text-magma-red transition-colors flex items-center gap-2">
                                                    {feature.title}
                                                    <motion.span
                                                        animate={{ x: hoveredIndex === i ? 5 : 0 }}
                                                        transition={{ duration: 0.3 }}
                                                    >
                                                        <ChevronRight size={18} className="text-magma-red opacity-0 group-hover:opacity-100 transition-opacity" />
                                                    </motion.span>
                                                </h4>
                                                <p className="text-white/50 text-sm leading-relaxed">
                                                    {feature.desc}
                                                </p>

                                                {/* Stats - show on active */}
                                                <AnimatePresence>
                                                    {activeFeature === i && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: 'auto' }}
                                                            exit={{ opacity: 0, height: 0 }}
                                                            className="flex gap-6 mt-4 pt-4 border-t border-white/10"
                                                        >
                                                            {Object.entries(feature.stats).map(([key, value]) => (
                                                                <motion.div
                                                                    key={key}
                                                                    initial={{ opacity: 0, y: 10 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    transition={{ delay: 0.1 }}
                                                                >
                                                                    <span className="text-[10px] text-white/40 uppercase tracking-widest">{key}</span>
                                                                    <p className="text-lg font-bold text-white">{value}</p>
                                                                </motion.div>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
