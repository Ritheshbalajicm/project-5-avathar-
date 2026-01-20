import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { ChevronRight, FileText } from 'lucide-react';

const loreEntries = [
    { id: 1, title: 'The Mangkwan Clan', category: 'People', desc: 'A tribe evolved to survive in the volcanic heat of the Mangkwan highlands.' },
    { id: 2, title: 'Varang the Unburnt', category: 'Character', desc: 'The fierce leader whose skin has hardened from years near the magma flows.' },
    { id: 3, title: 'Eywa\'s Fever', category: 'Event', desc: 'When Eywa\'s systems overheat, creating volcanic eruptions across Pandora.' },
    { id: 4, title: 'The Ember Pact', category: 'History', desc: 'An ancient agreement between the volcanic clans to unite against outside threats.' },
];

export const LoreArchive = () => {
    const [expandedId, setExpandedId] = useState(null);

    return (
        <section id="archive" className="py-24" style={{ backgroundColor: '#0a0a0c' }}>
            <div className="max-w-4xl mx-auto px-6 md:px-8">
                <SectionHeading subtitle="CLASSIFIED" centered>Archive</SectionHeading>

                <div className="space-y-4">
                    {loreEntries.map((entry, i) => (
                        <motion.div
                            key={entry.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white/5 rounded-xl border border-white/5 overflow-hidden"
                        >
                            <button
                                onClick={() => setExpandedId(expandedId === entry.id ? null : entry.id)}
                                className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-lg bg-magma-red/10 flex items-center justify-center">
                                        <FileText size={18} className="text-magma-red" />
                                    </div>
                                    <div>
                                        <span className="text-magma-red text-[10px] font-bold uppercase tracking-widest">{entry.category}</span>
                                        <h4 className="text-white font-bold">{entry.title}</h4>
                                    </div>
                                </div>
                                <ChevronRight size={18} className={`text-white/40 transition-transform ${expandedId === entry.id ? 'rotate-90' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {expandedId === entry.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="px-4 pb-4 text-white/60 text-sm leading-relaxed pl-18">{entry.desc}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
