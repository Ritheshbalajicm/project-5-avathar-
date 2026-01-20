import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Flame, Droplet, Mountain, Zap } from 'lucide-react';

const locations = [
    {
        id: 'highlands',
        name: 'Mangkwan Highlands',
        x: 65, y: 30,
        icon: Mountain,
        desc: 'Volcanic peaks where the Ash People make their home. Extreme heat and obsidian formations.',
        temp: '850°K',
        danger: 'High'
    },
    {
        id: 'rivers',
        name: 'Magma Rivers',
        x: 45, y: 50,
        icon: Flame,
        desc: 'Flowing rivers of molten rock that carve through the landscape.',
        temp: '1200°K',
        danger: 'Extreme'
    },
    {
        id: 'oasis',
        name: 'Thermal Oasis',
        x: 25, y: 65,
        icon: Droplet,
        desc: 'Hidden geothermal springs with bioluminescent life.',
        temp: '350°K',
        danger: 'Low'
    },
    {
        id: 'spires',
        name: 'Obsidian Spires',
        x: 75, y: 70,
        icon: Zap,
        desc: 'Towering formations of volcanic glass with ancient energy.',
        temp: '500°K',
        danger: 'Medium'
    }
];

export const InteractiveMap = ({ isOpen, onClose }) => {
    const [selected, setSelected] = useState(null);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[500] flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <div className="absolute inset-0 backdrop-blur-xl" style={{ backgroundColor: 'rgba(3, 3, 4, 0.92)' }} />

                    <motion.div
                        initial={{ scale: 0.9, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative border border-white/10 rounded-3xl w-full max-w-4xl overflow-hidden"
                        style={{ backgroundColor: '#0a0a0c' }}
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <MapPin className="text-magma-red" size={24} />
                                <h3 className="text-xl font-cinematic font-bold text-white">Pandora Map</h3>
                            </div>
                            <button onClick={onClose} className="text-white/40 hover:text-white">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6">
                            <div className="grid md:grid-cols-3 gap-6">
                                {/* Map Area */}
                                <div className="md:col-span-2 relative aspect-video rounded-2xl overflow-hidden bg-volcanic-black border border-white/10">
                                    <img
                                        src="/assets/world_v2.png"
                                        alt="Pandora Map"
                                        className="w-full h-full object-cover opacity-50"
                                    />

                                    {/* Location Markers */}
                                    {locations.map((loc) => {
                                        const Icon = loc.icon;
                                        const isSelected = selected?.id === loc.id;
                                        return (
                                            <motion.button
                                                key={loc.id}
                                                onClick={() => setSelected(loc)}
                                                whileHover={{ scale: 1.2 }}
                                                animate={{ scale: isSelected ? 1.3 : 1 }}
                                                className={`absolute w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isSelected ? 'bg-magma-red' : 'bg-white/10 hover:bg-magma-red/50'
                                                    }`}
                                                style={{ left: `${loc.x}%`, top: `${loc.y}%`, transform: 'translate(-50%, -50%)' }}
                                            >
                                                <Icon size={18} className="text-white" />
                                            </motion.button>
                                        );
                                    })}

                                    {/* Scan Lines */}
                                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(255,42,0,0.03)_50%)] bg-[length:100%_4px] pointer-events-none" />
                                </div>

                                {/* Info Panel */}
                                <div className="bg-white/5 rounded-2xl p-6">
                                    <AnimatePresence mode="wait">
                                        {selected ? (
                                            <motion.div
                                                key={selected.id}
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                            >
                                                <div className={`w-12 h-12 rounded-xl bg-magma-red/20 flex items-center justify-center mb-4`}>
                                                    <selected.icon className="text-magma-red" size={24} />
                                                </div>
                                                <h4 className="text-xl font-bold text-white mb-2">{selected.name}</h4>
                                                <p className="text-white/50 text-sm mb-4">{selected.desc}</p>

                                                <div className="space-y-2">
                                                    <div className="flex justify-between text-sm">
                                                        <span className="text-white/40">Temperature</span>
                                                        <span className="text-magma-red font-bold">{selected.temp}</span>
                                                    </div>
                                                    <div className="flex justify-between text-sm">
                                                        <span className="text-white/40">Danger Level</span>
                                                        <span className={`font-bold ${selected.danger === 'Extreme' ? 'text-red-500' :
                                                            selected.danger === 'High' ? 'text-orange-400' :
                                                                selected.danger === 'Medium' ? 'text-yellow-400' : 'text-green-400'
                                                            }`}>{selected.danger}</span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ) : (
                                            <motion.div
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="text-center py-8"
                                            >
                                                <MapPin className="text-white/20 mx-auto mb-4" size={40} />
                                                <p className="text-white/40 text-sm">Click a location on the map to view details</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
