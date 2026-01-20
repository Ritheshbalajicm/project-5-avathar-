import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Gamepad2, Ticket, Map } from 'lucide-react';

export const FloatingActions = ({ onTicketClick, onGamesClick, onMapClick }) => {
    const [showScrollTop, setShowScrollTop] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScrollTop(window.scrollY > 500);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const actions = [
        { icon: Ticket, label: 'Tickets', action: onTicketClick, color: 'from-magma-red to-lava-glow' },
        { icon: Gamepad2, label: 'Games', action: onGamesClick, color: 'from-accent-blue to-cyan-400' },
        { icon: Map, label: 'Map', action: onMapClick, color: 'from-purple-500 to-pink-400' }
    ];

    return (
        <div className="fixed bottom-8 right-8 z-[200] flex flex-col items-end gap-3">
            {/* Quick Actions */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="flex flex-col gap-2"
                    >
                        {actions.map((act, i) => (
                            <motion.button
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                onClick={() => {
                                    act.action?.();
                                    setIsExpanded(false);
                                }}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r ${act.color} text-white text-xs font-bold tracking-widest uppercase shadow-lg group`}
                            >
                                <act.icon size={16} />
                                <span>{act.label}</span>
                            </motion.button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main FAB */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsExpanded(!isExpanded)}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-all ${isExpanded
                        ? 'bg-white/10 backdrop-blur-xl rotate-45'
                        : 'bg-gradient-to-r from-magma-red to-lava-glow'
                    }`}
            >
                <span className={`text-white text-2xl transition-transform ${isExpanded ? 'rotate-45' : ''}`}>+</span>
            </motion.button>

            {/* Scroll to Top */}
            <AnimatePresence>
                {showScrollTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        onClick={scrollToTop}
                        whileHover={{ scale: 1.1 }}
                        className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white"
                    >
                        <ArrowUp size={20} />
                    </motion.button>
                )}
            </AnimatePresence>
        </div>
    );
};
