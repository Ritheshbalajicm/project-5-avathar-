import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';

// Scroll-triggered reveal animation wrapper
export const ScrollReveal = ({
    children,
    direction = 'up',
    delay = 0,
    duration = 0.8,
    className = '',
    once = true
}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once, margin: '-100px' });

    const directions = {
        up: { y: 60, x: 0 },
        down: { y: -60, x: 0 },
        left: { x: 60, y: 0 },
        right: { x: -60, y: 0 },
        scale: { scale: 0.8, y: 0, x: 0 }
    };

    const initial = directions[direction] || directions.up;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, ...initial }}
            animate={isInView ? { opacity: 1, y: 0, x: 0, scale: 1 } : { opacity: 0, ...initial }}
            transition={{
                duration,
                delay,
                ease: [0.25, 0.1, 0.25, 1]
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// Parallax scroll effect
export const ParallaxSection = ({
    children,
    speed = 0.5,
    className = ''
}) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start']
    });

    const y = useTransform(scrollYProgress, [0, 1], [100 * speed, -100 * speed]);
    const smoothY = useSpring(y, { stiffness: 100, damping: 30 });

    return (
        <motion.div ref={ref} style={{ y: smoothY }} className={className}>
            {children}
        </motion.div>
    );
};

// Stagger children animation
export const StaggerContainer = ({
    children,
    staggerDelay = 0.1,
    className = ''
}) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: staggerDelay
                    }
                }
            }}
            className={className}
        >
            {React.Children.map(children, (child, index) => (
                <motion.div
                    variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.6, ease: 'easeOut' }
                        }
                    }}
                >
                    {child}
                </motion.div>
            ))}
        </motion.div>
    );
};

// Floating animation
export const FloatingElement = ({
    children,
    duration = 4,
    distance = 15,
    className = ''
}) => {
    return (
        <motion.div
            animate={{
                y: [-distance, distance, -distance]
            }}
            transition={{
                duration,
                repeat: Infinity,
                ease: 'easeInOut'
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// Scale on scroll
export const ScaleOnScroll = ({
    children,
    className = ''
}) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'center center']
    });

    const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

    return (
        <motion.div
            ref={ref}
            style={{ scale, opacity }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// Horizontal scroll progress bar
export const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-1 z-[60] origin-left"
            style={{
                scaleX,
                background: 'linear-gradient(90deg, #ff3b10, #ff9500, #ff5722)'
            }}
        />
    );
};

// Text reveal on scroll
export const TextReveal = ({ text, className = '' }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    const words = text.split(' ');

    return (
        <span ref={ref} className={className}>
            {words.map((word, i) => (
                <motion.span
                    key={i}
                    className="inline-block mr-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                        duration: 0.4,
                        delay: i * 0.08,
                        ease: 'easeOut'
                    }}
                >
                    {word}
                </motion.span>
            ))}
        </span>
    );
};
