import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// 3D Flip Card - flips on hover to reveal back content
export const FlipCard = ({
    front,
    back,
    className = '',
    flipDirection = 'horizontal' // 'horizontal' or 'vertical'
}) => {
    const [isFlipped, setIsFlipped] = useState(false);

    const flipVariants = {
        front: {
            rotateY: flipDirection === 'horizontal' ? 0 : 0,
            rotateX: flipDirection === 'vertical' ? 0 : 0
        },
        back: {
            rotateY: flipDirection === 'horizontal' ? 180 : 0,
            rotateX: flipDirection === 'vertical' ? 180 : 0
        }
    };

    return (
        <div
            className={`relative cursor-pointer ${className}`}
            style={{ perspective: '1000px' }}
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
        >
            <motion.div
                className="relative w-full h-full"
                style={{ transformStyle: 'preserve-3d' }}
                animate={isFlipped ? 'back' : 'front'}
                variants={flipVariants}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
                {/* Front */}
                <div
                    className="absolute inset-0 w-full h-full"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    {front}
                </div>

                {/* Back */}
                <div
                    className="absolute inset-0 w-full h-full"
                    style={{
                        backfaceVisibility: 'hidden',
                        transform: flipDirection === 'horizontal' ? 'rotateY(180deg)' : 'rotateX(180deg)'
                    }}
                >
                    {back}
                </div>
            </motion.div>
        </div>
    );
};

// Morph Shape Animation
export const MorphShape = ({ className = '' }) => {
    return (
        <motion.div
            className={`absolute pointer-events-none ${className}`}
            animate={{
                borderRadius: [
                    '60% 40% 30% 70% / 60% 30% 70% 40%',
                    '30% 60% 70% 40% / 50% 60% 30% 60%',
                    '60% 40% 30% 70% / 60% 30% 70% 40%'
                ],
                rotate: [0, 180, 360]
            }}
            transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut'
            }}
            style={{
                width: '300px',
                height: '300px',
                background: 'linear-gradient(135deg, rgba(255, 59, 16, 0.2), rgba(255, 149, 0, 0.1))',
                filter: 'blur(40px)'
            }}
        />
    );
};

// Rotating Image Gallery
export const RotatingGallery = ({ images = [], size = 200 }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div
            className="relative"
            style={{
                width: size * 2,
                height: size * 2,
                perspective: '1000px'
            }}
        >
            {images.map((img, i) => {
                const angle = (360 / images.length) * i;
                const isActive = i === activeIndex;

                return (
                    <motion.div
                        key={i}
                        className="absolute cursor-pointer rounded-xl overflow-hidden border-2 border-white/10"
                        style={{
                            width: size,
                            height: size,
                            left: '50%',
                            top: '50%',
                            transformOrigin: 'center center'
                        }}
                        animate={{
                            rotateY: angle - activeIndex * (360 / images.length),
                            z: isActive ? 100 : -50,
                            x: '-50%',
                            y: '-50%',
                            scale: isActive ? 1.1 : 0.8,
                            opacity: isActive ? 1 : 0.5
                        }}
                        transition={{ duration: 0.5 }}
                        onClick={() => setActiveIndex(i)}
                        whileHover={{ scale: isActive ? 1.15 : 0.85 }}
                    >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                    </motion.div>
                );
            })}
        </div>
    );
};

// Typewriter with Cursor
export const TypewriterText = ({
    text,
    speed = 50,
    className = '',
    onComplete
}) => {
    const [displayedText, setDisplayedText] = useState('');
    const [isComplete, setIsComplete] = useState(false);

    React.useEffect(() => {
        let index = 0;
        setDisplayedText('');
        setIsComplete(false);

        const timer = setInterval(() => {
            if (index < text.length) {
                setDisplayedText(text.slice(0, index + 1));
                index++;
            } else {
                setIsComplete(true);
                onComplete?.();
                clearInterval(timer);
            }
        }, speed);

        return () => clearInterval(timer);
    }, [text, speed]);

    return (
        <span className={className}>
            {displayedText}
            <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-0.5 h-[1em] bg-magma-red ml-1"
            />
        </span>
    );
};

// Wave Text Animation
export const WaveText = ({ text, className = '' }) => {
    return (
        <span className={className}>
            {text.split('').map((char, i) => (
                <motion.span
                    key={i}
                    className="inline-block"
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        delay: i * 0.05,
                        ease: 'easeInOut'
                    }}
                >
                    {char === ' ' ? '\u00A0' : char}
                </motion.span>
            ))}
        </span>
    );
};

// Bounce In Animation Wrapper
export const BounceIn = ({ children, delay = 0, className = '' }) => (
    <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
            delay
        }}
        className={className}
    >
        {children}
    </motion.div>
);

// Slide In Animation Wrapper
export const SlideIn = ({
    children,
    direction = 'left',
    delay = 0,
    className = ''
}) => {
    const directions = {
        left: { x: -100, y: 0 },
        right: { x: 100, y: 0 },
        up: { x: 0, y: 100 },
        down: { x: 0, y: -100 }
    };

    return (
        <motion.div
            initial={{ opacity: 0, ...directions[direction] }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay, ease: 'easeOut' }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// Pulse Ring Animation
export const PulseRing = ({ color = '#ff3b10', size = 100, className = '' }) => (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
        {[0, 1, 2].map((i) => (
            <motion.div
                key={i}
                className="absolute inset-0 rounded-full border-2"
                style={{ borderColor: color }}
                animate={{
                    scale: [1, 2, 2],
                    opacity: [0.5, 0.2, 0]
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.6
                }}
            />
        ))}
        <div
            className="absolute inset-0 rounded-full"
            style={{ backgroundColor: color, opacity: 0.3 }}
        />
    </div>
);

// Glitch Image Effect
export const GlitchImage = ({ src, alt = '', className = '' }) => {
    const [isGlitching, setIsGlitching] = useState(false);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setIsGlitching(true);
            setTimeout(() => setIsGlitching(false), 200);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`relative overflow-hidden ${className}`}>
            <img src={src} alt={alt} className="w-full h-full object-cover" />

            {isGlitching && (
                <>
                    <motion.img
                        src={src}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ mixBlendMode: 'multiply' }}
                        animate={{ x: [-5, 5, -3, 3, 0] }}
                        transition={{ duration: 0.2 }}
                    />
                    <motion.div
                        className="absolute inset-0"
                        style={{
                            background: 'linear-gradient(transparent 0%, rgba(255, 59, 16, 0.1) 50%, transparent 100%)',
                            backgroundSize: '100% 4px'
                        }}
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 0.2 }}
                    />
                </>
            )}
        </div>
    );
};

// Floating Icons
export const FloatingIcons = ({ icons = [], className = '' }) => (
    <div className={`relative ${className}`}>
        {icons.map((Icon, i) => (
            <motion.div
                key={i}
                className="absolute"
                style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`
                }}
                animate={{
                    y: [0, -20, 0],
                    x: [0, Math.sin(i) * 10, 0],
                    rotate: [0, 10, -10, 0]
                }}
                transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: i * 0.5
                }}
            >
                <Icon size={24} className="text-magma-red/50" />
            </motion.div>
        ))}
    </div>
);
