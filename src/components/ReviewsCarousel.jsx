import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
    {
        critic: "Peter Travers",
        outlet: "Rolling Stone",
        quote: "Cameron has done it again. Fire & Ash is a breathtaking visual masterpiece.",
        rating: 5,
        img: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
        critic: "Manohla Dargis",
        outlet: "New York Times",
        quote: "A volcanic eruption of emotions. The Ash People bring a new dimension to Pandora.",
        rating: 4.5,
        img: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
        critic: "David Ehrlich",
        outlet: "IndieWire",
        quote: "Fire & Ash burns bright. Cameron's vision redefines what's possible in filmmaking.",
        rating: 4,
        img: "https://randomuser.me/api/portraits/men/85.jpg"
    },
    {
        critic: "Richard Roeper",
        outlet: "Chicago Sun-Times",
        quote: "An unforgettable cinematic experience. The volcanic world is absolutely mesmerizing.",
        rating: 5,
        img: "https://randomuser.me/api/portraits/men/54.jpg"
    }
];

export const ReviewsCarousel = () => {
    const [current, setCurrent] = useState(0);

    /* Auto-rotate every 6 seconds */
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % reviews.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const prev = () => setCurrent((current - 1 + reviews.length) % reviews.length);
    const next = () => setCurrent((current + 1) % reviews.length);

    return (
        <section className="py-32 relative z-10 overflow-hidden" style={{ backgroundColor: '#030304' }}>
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2011&auto=format&fit=crop"
                    alt="Volcanic Ash Background"
                    className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-volcanic-black via-transparent to-volcanic-black"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-volcanic-black/80 via-transparent to-volcanic-black/80"></div>
                <div className="absolute inset-0 bg-black/60"></div> {/* Darkener for text readability */}
            </div>

            <div className="max-w-4xl mx-auto px-6 md:px-8 relative z-10">
                <SectionHeading subtitle="CRITICAL ACCLAIM" centered>Reviews</SectionHeading>

                <div className="relative mt-12">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                            className="text-center"
                        >
                            {/* Quote Icon with Glow */}
                            <div className="relative inline-block">
                                <Quote className="mx-auto text-magma-red mb-8 relative z-10" size={56} />
                                <div className="absolute inset-0 blur-xl bg-magma-red/30 -z-10 rounded-full"></div>
                            </div>

                            {/* Quote Text */}
                            <p className="text-2xl md:text-4xl text-white font-serif italic leading-relaxed mb-10 max-w-3xl mx-auto drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]">
                                "{reviews[current].quote}"
                            </p>

                            {/* Stars with Glow */}
                            <div className="flex justify-center gap-2 mb-8 p-3 rounded-full bg-black/40 backdrop-blur-sm inline-flex border border-white/5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        size={22}
                                        className={`${i < Math.floor(reviews[current].rating) ? 'text-amber-500 fill-amber-500 shadow-[0_0_10px_theme(colors.amber.500)]' : 'text-white/10'}`}
                                    />
                                ))}
                            </div>

                            {/* Critic Info with Photo */}
                            <div className="flex items-center justify-center gap-5 mt-4">
                                <div className="relative">
                                    <img
                                        src={reviews[current].img}
                                        alt={reviews[current].critic}
                                        className="w-16 h-16 rounded-full border-2 border-magma-red shadow-[0_0_15px_theme(colors.magma-red)] object-cover"
                                    />
                                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-volcanic-black rounded-full flex items-center justify-center border border-white/20">
                                        <Quote size={10} className="text-magma-red" />
                                    </div>
                                </div>

                                <div className="text-left">
                                    <p className="text-white font-bold text-xl tracking-wide">{reviews[current].critic}</p>
                                    <p className="text-magma-red text-sm font-bold uppercase tracking-widest opacity-80">{reviews[current].outlet}</p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between items-center absolute top-1/2 -translate-y-1/2 left-0 right-0 w-full pointer-events-none md:-px-16">
                        <button onClick={prev} className="pointer-events-auto p-4 rounded-full bg-black/50 border border-white/10 text-white hover:bg-magma-red hover:border-magma-red hover:scale-110 transition-all backdrop-blur-md group">
                            <ChevronLeft size={28} className="group-hover:-translate-x-1 transition-transform" />
                        </button>

                        <button onClick={next} className="pointer-events-auto p-4 rounded-full bg-black/50 border border-white/10 text-white hover:bg-magma-red hover:border-magma-red hover:scale-110 transition-all backdrop-blur-md group">
                            <ChevronRight size={28} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Pagination Dots */}
                    <div className="flex justify-center gap-3 mt-12">
                        {reviews.map((_, i) => (
                            <button key={i} onClick={() => setCurrent(i)}
                                className={`h-1.5 rounded-full transition-all duration-500 ${current === i ? 'w-8 bg-magma-red shadow-[0_0_10px_theme(colors.magma-red)]' : 'w-2 bg-white/20 hover:bg-white/40'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
