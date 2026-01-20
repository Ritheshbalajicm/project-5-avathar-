import React from 'react';
import { motion } from 'framer-motion';

export const SectionHeading = ({ subtitle, children, centered = false }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className={`mb-12 ${centered ? 'text-center' : ''}`}
    >
        {/* Subtitle */}
        {subtitle && (
            <div className={`flex items-center gap-3 mb-4 ${centered ? 'justify-center' : ''}`}>
                <motion.span
                    className="w-8 h-px"
                    style={{ backgroundColor: '#ff3b10' }}
                    initial={{ width: 0 }}
                    whileInView={{ width: 32 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                />
                <span
                    className="text-[10px] font-bold tracking-[0.4em] uppercase"
                    style={{ color: '#ff3b10' }}
                >
                    {subtitle}
                </span>
                {centered && (
                    <motion.span
                        className="w-8 h-px"
                        style={{ backgroundColor: '#ff3b10' }}
                        initial={{ width: 0 }}
                        whileInView={{ width: 32 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    />
                )}
            </div>
        )}

        {/* Main Heading */}
        <h2
            className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-[0.08em] text-white leading-tight"
            style={{
                fontFamily: "'Cinzel Decorative', serif",
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.8), 0 0 40px rgba(255, 59, 16, 0.1)'
            }}
        >
            {children}
        </h2>
    </motion.div>
);
