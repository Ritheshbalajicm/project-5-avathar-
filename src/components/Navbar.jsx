import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Ticket } from 'lucide-react';

export const Navbar = ({ onTicketClick }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    React.useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Archive', href: '#archive' },
        { name: 'World', href: '#world' },
        { name: 'Characters', href: '#characters' },
        { name: 'Media', href: '#media' }
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled
                    ? 'backdrop-blur-xl py-4 border-b border-white/5'
                    : 'bg-transparent py-6'
                    }`}
                style={isScrolled ? { backgroundColor: 'rgba(3, 3, 4, 0.9)' } : {}}
            >
                <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
                    {/* Logo */}
                    <motion.a
                        href="#"
                        className="flex items-center gap-3"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-magma-red to-ember-orange flex items-center justify-center">
                            <span className="text-white font-bold text-lg">A</span>
                        </div>
                        <div className="hidden sm:block">
                            <span className="text-white font-cinematic font-bold text-lg tracking-[0.2em]">AVATAR</span>
                            <span className="block text-magma-red text-[10px] tracking-[0.3em] font-bold -mt-1">FIRE & ASH</span>
                        </div>
                    </motion.a>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <motion.a
                                key={link.name}
                                href={link.href}
                                className="relative px-5 py-2 text-white/70 hover:text-white text-sm font-semibold tracking-[0.15em] uppercase transition-colors group"
                                whileHover={{ y: -2 }}
                            >
                                {link.name}
                                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-magma-red group-hover:w-1/2 transition-all duration-300" />
                            </motion.a>
                        ))}
                    </div>

                    {/* CTA Button */}
                    <div className="hidden md:flex items-center gap-4">
                        <motion.button
                            onClick={onTicketClick}
                            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255, 42, 0, 0.4)' }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center gap-2 bg-gradient-to-r from-magma-red to-lava-glow px-6 py-3 rounded-xl text-white text-xs font-bold tracking-[0.15em] uppercase shadow-lg"
                        >
                            <Ticket size={16} />
                            Get Tickets
                        </motion.button>
                    </div>

                    {/* Mobile Menu Button */}
                    <motion.button
                        className="md:hidden text-white p-2 rounded-lg bg-white/5"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        whileTap={{ scale: 0.9 }}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </motion.button>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.3 }}
                        className="fixed inset-0 z-[49] md:hidden"
                    >
                        <div className="absolute inset-0 backdrop-blur-xl" style={{ backgroundColor: 'rgba(3, 3, 4, 0.95)' }} onClick={() => setIsMenuOpen(false)} />
                        <div className="absolute top-20 right-0 w-full max-w-sm h-auto border-l border-white/10 p-8" style={{ backgroundColor: '#0a0a0c' }}>
                            <div className="flex flex-col gap-2">
                                {navLinks.map((link, i) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="text-white text-2xl font-bold tracking-[0.1em] uppercase py-4 border-b border-white/5 hover:text-magma-red transition-colors"
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}
                            </div>
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                onClick={() => {
                                    setIsMenuOpen(false);
                                    onTicketClick?.();
                                }}
                                className="w-full mt-8 bg-gradient-to-r from-magma-red to-lava-glow px-6 py-4 rounded-xl text-white font-bold tracking-[0.15em] uppercase text-center flex items-center justify-center gap-3"
                            >
                                <Ticket size={18} />
                                Get Tickets
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
