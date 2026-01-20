import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Shield, Heart, ArrowRight } from 'lucide-react';

const characters = [
    {
        id: 1,
        name: 'Jake Sully',
        role: 'Toruk Makto',
        img: '/assets/jake_ash.png',
        stats: { strength: 95, agility: 88, spirit: 92, combat: 97, leadership: 96 }
    },
    {
        id: 2,
        name: 'Varang',
        role: 'Ash Leader',
        img: '/assets/varang_ash.png',
        stats: { strength: 98, agility: 75, spirit: 85, combat: 94, leadership: 90 }
    },
    {
        id: 3,
        name: 'Neytiri',
        role: 'Tsahìk',
        img: '/assets/neytiri_ash.png',
        stats: { strength: 82, agility: 96, spirit: 100, combat: 91, leadership: 88 }
    }
];

const StatBar = ({ label, value1, value2, icon: Icon }) => {
    const diff = value1 - value2;
    return (
        <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
                <span className="text-white/60 text-xs uppercase tracking-wider flex items-center gap-2">
                    <Icon size={12} />
                    {label}
                </span>
                <span className={`text-xs font-bold ${diff > 0 ? 'text-green-400' : diff < 0 ? 'text-red-400' : 'text-white/40'}`}>
                    {diff > 0 ? `+${diff}` : diff}
                </span>
            </div>
            <div className="flex gap-2 items-center">
                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${value1}%` }}
                        className="h-full bg-gradient-to-r from-magma-red to-ember-orange"
                    />
                </div>
                <span className="text-white text-sm font-bold w-8">{value1}</span>
                <span className="text-white/20">vs</span>
                <span className="text-white text-sm font-bold w-8">{value2}</span>
                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${value2}%` }}
                        className="h-full bg-gradient-to-r from-accent-blue to-cyan-400"
                    />
                </div>
            </div>
        </div>
    );
};

export const CharacterCompare = ({ isOpen, onClose }) => {
    const [char1, setChar1] = useState(characters[0]);
    const [char2, setChar2] = useState(characters[1]);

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
                            <h3 className="text-2xl font-cinematic font-bold text-white">Character Comparison</h3>
                            <button onClick={onClose} className="text-white/40 hover:text-white">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6">
                            {/* Character Selectors */}
                            <div className="grid grid-cols-2 gap-8 mb-8">
                                {[{ char: char1, setChar: setChar1, color: 'magma-red' }, { char: char2, setChar: setChar2, color: 'accent-blue' }].map((item, idx) => (
                                    <div key={idx}>
                                        <div className="flex gap-2 mb-4">
                                            {characters.map((c) => (
                                                <button
                                                    key={c.id}
                                                    onClick={() => item.setChar(c)}
                                                    className={`flex-1 p-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${item.char.id === c.id
                                                        ? `bg-${item.color} text-white`
                                                        : 'bg-white/5 text-white/40 hover:bg-white/10'
                                                        }`}
                                                >
                                                    {c.name}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                                            <img src={item.char.img} alt={item.char.name} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-gradient-to-t from-volcanic-black via-transparent to-transparent" />
                                            <div className="absolute bottom-4 left-4">
                                                <p className="text-xs text-white/60 uppercase tracking-wider">{item.char.role}</p>
                                                <h4 className="text-xl font-bold text-white">{item.char.name}</h4>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Stats Comparison */}
                            <div className="bg-white/5 rounded-2xl p-6">
                                <StatBar label="Strength" value1={char1.stats.strength} value2={char2.stats.strength} icon={Shield} />
                                <StatBar label="Agility" value1={char1.stats.agility} value2={char2.stats.agility} icon={Zap} />
                                <StatBar label="Spirit" value1={char1.stats.spirit} value2={char2.stats.spirit} icon={Heart} />
                                <StatBar label="Combat" value1={char1.stats.combat} value2={char2.stats.combat} icon={Shield} />
                                <StatBar label="Leadership" value1={char1.stats.leadership} value2={char2.stats.leadership} icon={Zap} />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
