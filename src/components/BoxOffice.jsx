import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { TrendingUp, Globe, Trophy, Calendar } from 'lucide-react';

const stats = [
    { label: 'Worldwide Gross', value: '$2.8B', icon: Globe, color: 'text-magma-red' },
    { label: 'Opening Weekend', value: '$520M', icon: TrendingUp, color: 'text-ember-orange' },
    { label: 'Oscar Nominations', value: '11', icon: Trophy, color: 'text-accent-blue' },
    { label: 'Weeks at #1', value: '8', icon: Calendar, color: 'text-purple-400' }
];

const platforms = [
    { name: 'Theaters', status: 'Now Playing', available: true },
    { name: 'Disney+', status: 'Coming Soon', available: false },
    { name: 'Digital', status: 'Pre-Order', available: true },
    { name: 'Blu-ray', status: 'March 2026', available: false }
];

export const BoxOffice = () => (
    <section className="py-24" style={{ backgroundColor: '#030304' }}>
        <div className="max-w-5xl mx-auto px-6 md:px-8">
            <SectionHeading subtitle="BOX OFFICE" centered>Performance</SectionHeading>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center p-5 rounded-2xl bg-white/5"
                        >
                            <Icon className={`mx-auto mb-3 ${stat.color}`} size={28} />
                            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                            <p className="text-white/50 text-xs mt-1">{stat.label}</p>
                        </motion.div>
                    );
                })}
            </div>

            {/* Where to Watch */}
            <h3 className="text-white text-lg font-bold text-center mb-6">Where to Watch</h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {platforms.map((p, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className={`p-4 rounded-xl text-center ${p.available
                            ? 'bg-magma-red/10 border border-magma-red/30'
                            : 'bg-white/5 border border-white/10'
                            }`}
                    >
                        <h4 className="text-white font-bold">{p.name}</h4>
                        <p className={`text-xs ${p.available ? 'text-magma-red' : 'text-white/40'}`}>
                            {p.status}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);
