import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Flame, Waves, Mountain, Check, X } from 'lucide-react';

const CLANS = [
    {
        id: 'omaticaya',
        name: 'Omaticaya',
        subtitle: 'The Forest People',
        description: 'Guardians of the great forest and Hometree. Masters of the bow and connected deeply to Eywa.',
        icon: Users,
        color: '#22c55e',
        gradient: 'from-green-500/20 to-emerald-600/20',
        borderColor: 'border-green-500/50'
    },
    {
        id: 'metkayina',
        name: 'Metkayina',
        subtitle: 'The Reef People',
        description: 'Ocean dwellers who command the seas and ride the mighty Tulkun. Free divers without equal.',
        icon: Waves,
        color: '#00e5ff',
        gradient: 'from-cyan-500/20 to-blue-600/20',
        borderColor: 'border-cyan-500/50'
    },
    {
        id: 'ash_people',
        name: 'Ash People',
        subtitle: 'The Fire Clan',
        description: 'Born from volcanic fury, they have severed their bond with Eywa. Embrace the consuming fire.',
        icon: Flame,
        color: '#ff3b10',
        gradient: 'from-red-500/20 to-orange-600/20',
        borderColor: 'border-red-500/50'
    }
];

export const ClanSelector = ({ isOpen, onClose, onSelect }) => {
    const [selectedClan, setSelectedClan] = useState(null);
    const [hoveredClan, setHoveredClan] = useState(null);

    const handleSelect = (clan) => {
        setSelectedClan(clan.id);
        localStorage.setItem('selectedClan', clan.id);
        onSelect?.(clan);
    };

    const handleConfirm = () => {
        if (selectedClan) {
            onClose?.();
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                    style={{ backgroundColor: 'rgba(0, 0, 0, 0.9)' }}
                >
                    {/* Background Effects */}
                    <motion.div
                        className="absolute inset-0 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                    >
                        <div
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
                            style={{
                                background: `radial-gradient(circle, ${hoveredClan ? CLANS.find(c => c.id === hoveredClan)?.color + '20' : 'rgba(255, 59, 16, 0.1)'} 0%, transparent 70%)`,
                                filter: 'blur(60px)'
                            }}
                        />
                    </motion.div>

                    {/* Modal */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="relative w-full max-w-4xl"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 text-white/50 hover:text-white transition-colors z-10"
                        >
                            <X size={24} />
                        </button>

                        {/* Header */}
                        <div className="text-center mb-10">
                            <motion.div
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.2 }}
                            >
                                <h2
                                    className="text-3xl md:text-5xl font-bold text-white mb-4"
                                    style={{ fontFamily: "'Cinzel Decorative', serif" }}
                                >
                                    CHOOSE YOUR ALLEGIANCE
                                </h2>
                                <p className="text-white/50 text-lg">
                                    Your choice will shape your journey through Pandora
                                </p>
                            </motion.div>
                        </div>

                        {/* Clan Cards */}
                        <div className="grid md:grid-cols-3 gap-6">
                            {CLANS.map((clan, index) => (
                                <motion.div
                                    key={clan.id}
                                    initial={{ y: 30, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.3 + index * 0.1 }}
                                    onMouseEnter={() => setHoveredClan(clan.id)}
                                    onMouseLeave={() => setHoveredClan(null)}
                                    onClick={() => handleSelect(clan)}
                                    className={`
                                        relative cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300
                                        ${selectedClan === clan.id ? clan.borderColor : 'border-white/10'}
                                        bg-gradient-to-br ${clan.gradient}
                                        hover:scale-105 hover:border-white/30
                                    `}
                                    style={{
                                        boxShadow: selectedClan === clan.id
                                            ? `0 0 40px ${clan.color}40`
                                            : 'none'
                                    }}
                                >
                                    {/* Selected Indicator */}
                                    {selectedClan === clan.id && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center"
                                            style={{ backgroundColor: clan.color }}
                                        >
                                            <Check size={16} className="text-white" />
                                        </motion.div>
                                    )}

                                    {/* Icon */}
                                    <motion.div
                                        animate={{
                                            scale: hoveredClan === clan.id ? 1.1 : 1,
                                            rotate: hoveredClan === clan.id ? [0, -5, 5, 0] : 0
                                        }}
                                        transition={{ duration: 0.3 }}
                                        className="w-16 h-16 rounded-xl flex items-center justify-center mb-4"
                                        style={{ backgroundColor: `${clan.color}20` }}
                                    >
                                        <clan.icon size={32} style={{ color: clan.color }} />
                                    </motion.div>

                                    {/* Content */}
                                    <h3 className="text-2xl font-bold text-white mb-1">
                                        {clan.name}
                                    </h3>
                                    <p className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: clan.color }}>
                                        {clan.subtitle}
                                    </p>
                                    <p className="text-white/60 text-sm leading-relaxed">
                                        {clan.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Confirm Button */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="flex justify-center mt-10"
                        >
                            <motion.button
                                whileHover={{ scale: selectedClan ? 1.05 : 1 }}
                                whileTap={{ scale: selectedClan ? 0.95 : 1 }}
                                onClick={handleConfirm}
                                disabled={!selectedClan}
                                className={`
                                    px-10 py-4 rounded-xl font-bold tracking-widest text-sm uppercase
                                    transition-all duration-300
                                    ${selectedClan
                                        ? 'bg-gradient-to-r from-magma-red to-orange-500 text-white cursor-pointer'
                                        : 'bg-white/10 text-white/30 cursor-not-allowed'
                                    }
                                `}
                                style={{
                                    boxShadow: selectedClan ? '0 10px 40px rgba(255, 59, 16, 0.4)' : 'none'
                                }}
                            >
                                Confirm Allegiance
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

// Hook to get current clan
export const useSelectedClan = () => {
    const [clan, setClan] = useState(null);

    React.useEffect(() => {
        const savedClan = localStorage.getItem('selectedClan');
        if (savedClan) {
            setClan(CLANS.find(c => c.id === savedClan) || null);
        }
    }, []);

    return clan;
};
