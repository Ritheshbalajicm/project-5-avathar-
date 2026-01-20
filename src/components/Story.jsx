import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

export const Story = () => {
    return (
        <section id="story" className="section-full bg-volcanic-black p-0 py-20">
            <div className="container-wide px-6">
                <div className="grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="relative group cursor-pointer"
                    >
                        <div className="absolute -inset-4 bg-magma-red/10 rounded-3xl blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden glass border border-white/5 shadow-2xl">
                            <motion.img
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 1.2 }}
                                src="/assets/ash_warrior.png"
                                alt="Ash People Warrior"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-volcanic-black via-transparent to-transparent opacity-80" />
                            <div className="absolute bottom-10 left-10 right-10">
                                <p className="font-cinematic text-3xl mb-2 text-white glow-text">THE MANGKWAN</p>
                                <div className="h-px w-0 group-hover:w-16 bg-magma-red transition-all duration-500 mb-4" />
                                <p className="text-[9px] tracking-[0.4em] opacity-50 uppercase font-black text-white">Children of the Core</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="space-y-10"
                    >
                        <SectionHeading subtitle="THE AWAKENING">A WORLD IN ASH</SectionHeading>
                        <p className="text-xl md:text-2xl text-white/80 leading-relaxed font-light">
                            The oceans of Pandora are vast, but beneath the waves, a <span className="text-magma-red font-bold">primal fire</span> has reached the surface.
                        </p>
                        <div className="space-y-6 text-white/60 text-lg leading-relaxed">
                            <p>
                                Following the exodus from the Metkayina reefs, the Sully family faces their darkest trial yet. In the shadow of the great active volcanoes, a new clan emerges from the smoke.
                            </p>
                            <p>
                                The Ash People—a clan that has lost its connection to Eywa and embraced the destructive purity of the flame.
                                <span className="block mt-4 italic text-magma-red/70 font-cinematic">"The core does not dream. It only consumes."</span>
                            </p>
                        </div>
                        <motion.button
                            whileHover={{ x: 10 }}
                            className="group flex items-center gap-6 text-magma-red font-black tracking-[0.4em] uppercase text-[10px]"
                        >
                            <span className="relative">
                                Read the Scripture
                                <span className="absolute -bottom-2 left-0 w-full h-[1.5px] bg-magma-red/30 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                            </span>
                            <div className="w-10 h-10 rounded-full glass flex items-center justify-center border border-white/10 group-hover:bg-magma-red transition-all">
                                <ArrowRight size={14} className="group-hover:text-white transition-colors" />
                            </div>
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};
