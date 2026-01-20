import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Camera, Film, Users, Clapperboard, X } from 'lucide-react';

const btsContent = [
    { id: 1, title: 'Motion Capture', category: 'Tech', icon: Camera, img: '/assets/hero_v2.png', desc: 'Revolutionary performance capture technology.' },
    { id: 2, title: 'World Building', category: 'VFX', icon: Film, img: '/assets/world_v2.png', desc: 'Creating volcanic landscapes with new techniques.' },
    { id: 3, title: 'Cast & Crew', category: 'People', icon: Users, img: '/assets/jake_ash.png', desc: 'The talented artists behind the vision.' },
    { id: 4, title: "Director's Vision", category: 'Direction', icon: Clapperboard, img: '/assets/varang_ash.png', desc: "Cameron's inspiration for the Mangkwan clan." }
];

export const BehindTheScenes = () => {
    const [selected, setSelected] = useState(null);

    return (
        <section className="py-24" style={{ backgroundColor: '#0a0a0c' }}>
            <div className="max-w-5xl mx-auto px-6 md:px-8">
                <SectionHeading subtitle="EXCLUSIVE" centered>Behind The Scenes</SectionHeading>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {btsContent.map((item, i) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ y: -5 }}
                                onClick={() => setSelected(item)}
                                className="group cursor-pointer"
                            >
                                <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-volcanic-black via-transparent to-transparent" />
                                    <div className="absolute top-3 left-3 px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm flex items-center gap-1">
                                        <Icon size={10} className="text-magma-red" />
                                        <span className="text-white text-[10px] font-bold">{item.category}</span>
                                    </div>
                                </div>
                                <h4 className="text-white font-bold text-sm group-hover:text-magma-red transition-colors">{item.title}</h4>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selected && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[500] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
                        <div className="absolute inset-0 bg-volcanic-black/95 backdrop-blur-xl" />
                        <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="relative bg-obsidian border border-white/10 rounded-2xl w-full max-w-lg overflow-hidden">
                            <div className="aspect-video relative">
                                <img src={selected.img} alt={selected.title} className="w-full h-full object-cover" />
                                <button onClick={() => setSelected(null)} className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white"><X size={16} /></button>
                            </div>
                            <div className="p-5">
                                <span className="text-magma-red text-xs font-bold uppercase">{selected.category}</span>
                                <h3 className="text-xl font-bold text-white mt-1">{selected.title}</h3>
                                <p className="text-white/60 text-sm mt-2">{selected.desc}</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};
