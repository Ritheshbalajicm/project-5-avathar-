import React from 'react';
import { motion } from 'framer-motion';
import { Ticket, Flame, Twitter, Instagram, Youtube } from 'lucide-react';

export const CTA = () => (
    <section className="min-h-[60vh] py-24 relative overflow-hidden" style={{ backgroundColor: '#030304' }}>
        {/* Background Glow */}
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[600px] h-[600px] bg-magma-red/10 blur-[150px] rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                <span className="text-magma-red text-xs font-bold tracking-[0.8em] uppercase mb-6 block">
                    Coming December 2025
                </span>

                <h2 className="text-4xl md:text-6xl font-cinematic font-bold text-white mb-8 drop-shadow-[0_0_30px_rgba(255,42,0,0.3)]">
                    Experience The Fire
                </h2>

                <p className="text-white/50 text-lg max-w-xl mx-auto mb-12">
                    Witness the next chapter of the Avatar saga. Journey to the volcanic lands of Pandora.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(255, 42, 0, 0.5)' }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-3 bg-magma-red px-10 py-5 rounded-xl font-bold tracking-widest text-xs uppercase text-white"
                    >
                        <Ticket size={18} />
                        Get Tickets Now
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-10 py-5 rounded-xl font-bold tracking-widest text-xs uppercase text-white"
                    >
                        <Flame size={18} />
                        Watch Trailer
                    </motion.button>
                </div>
            </motion.div>
        </div>
    </section>
);

export const Footer = () => (
    <footer className="py-16 border-t border-white/5" style={{ backgroundColor: '#0a0a0c' }}>
        <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                {/* Logo */}
                <div className="text-center md:text-left">
                    <h3 className="font-cinematic text-2xl font-bold text-white tracking-[0.3em] mb-2">
                        AVATAR
                    </h3>
                    <p className="text-white/30 text-xs tracking-widest uppercase">
                        Fire & Ash
                    </p>
                </div>

                {/* Social Links */}
                <div className="flex gap-4">
                    {[Twitter, Instagram, Youtube].map((Icon, i) => (
                        <motion.a
                            key={i}
                            href="#"
                            whileHover={{ scale: 1.1, color: '#ff2a00' }}
                            className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-magma-red transition-colors"
                        >
                            <Icon size={20} />
                        </motion.a>
                    ))}
                </div>

                {/* Copyright */}
                <p className="text-white/30 text-xs text-center md:text-right">
                    © 2025 20th Century Studios. All Rights Reserved.
                </p>
            </div>
        </div>
    </footer>
);
