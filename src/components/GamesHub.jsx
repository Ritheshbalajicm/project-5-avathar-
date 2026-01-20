import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Gamepad2, Brain, Lock, Map } from 'lucide-react';

const games = [
    { id: 'quiz', name: 'Character Quiz', desc: 'Which Na\'vi are you?', icon: Brain, color: 'from-magma-red to-orange-500' },
    { id: 'memory', name: 'Memory Match', desc: 'Test your memory', icon: Gamepad2, color: 'from-accent-blue to-cyan-400' },
    { id: 'decrypt', name: 'Decrypt Archive', desc: 'Hack the system', icon: Lock, color: 'from-green-500 to-emerald-400' },
    { id: 'map', name: 'Explore Map', desc: 'Discover Pandora', icon: Map, color: 'from-purple-500 to-pink-400' }
];

export const GamesHub = ({ onGameSelect }) => (
    <section className="py-24" style={{ backgroundColor: '#030304' }}>
        <div className="max-w-5xl mx-auto px-6 md:px-8">
            <SectionHeading subtitle="INTERACTIVE" centered>Games</SectionHeading>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {games.map((game, i) => {
                    const Icon = game.icon;
                    return (
                        <motion.button
                            key={game.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            whileHover={{ scale: 1.05, y: -5 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => onGameSelect(game.id)}
                            className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 text-left"
                        >
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${game.color} flex items-center justify-center mb-3`}>
                                <Icon className="text-white" size={24} />
                            </div>
                            <h4 className="text-white font-bold">{game.name}</h4>
                            <p className="text-white/50 text-xs mt-1">{game.desc}</p>
                        </motion.button>
                    );
                })}
            </div>
        </div>
    </section>
);
