import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';

const timelineEvents = [
    { year: '2154', title: 'First Contact', desc: 'Jake Sully arrives on Pandora' },
    { year: '2170', title: 'The Great Migration', desc: 'Omaticaya relocate after attack' },
    { year: '2189', title: 'RDA Returns', desc: 'Mining resumes near volcanoes' },
    { year: '2192', title: 'Ash Discovery', desc: 'First contact with Mangkwan clan' },
    { year: '2195', title: 'Fire & Ash', desc: 'The volcanic war begins' },
];

export const Timeline = () => (
    <section className="py-24 overflow-hidden" style={{ backgroundColor: '#0a0a0c' }}>
        <div className="max-w-6xl mx-auto px-6 md:px-8">
            <SectionHeading subtitle="HISTORY" centered>Timeline</SectionHeading>
        </div>

        {/* Horizontal Scroll */}
        <div className="overflow-x-auto pb-6 hide-scrollbar">
            <div className="flex gap-6 px-6 md:px-8 min-w-max">
                {timelineEvents.map((event, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="relative w-56 flex-shrink-0"
                    >
                        {/* Connector */}
                        {i < timelineEvents.length - 1 && (
                            <div className="absolute top-5 left-full w-6 h-px bg-white/10" />
                        )}

                        {/* Year Dot */}
                        <div className="w-10 h-10 rounded-full bg-magma-red/20 border-2 border-magma-red flex items-center justify-center text-magma-red font-bold text-xs mb-4">
                            {event.year.slice(2)}
                        </div>

                        {/* Card */}
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                            <span className="text-magma-red text-xs font-bold">{event.year}</span>
                            <h4 className="text-white font-bold mt-1">{event.title}</h4>
                            <p className="text-white/50 text-sm mt-1">{event.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>

        <p className="text-center text-white/30 text-xs mt-4">← Scroll →</p>
    </section>
);
