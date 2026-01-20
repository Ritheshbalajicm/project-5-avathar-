import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export const MagneticButton = ({
    children,
    className = '',
    strength = 0.4,
    radius = 150,
    onClick,
    ...props
}) => {
    const buttonRef = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e) => {
        if (!buttonRef.current) return;

        const rect = buttonRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;
        const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

        if (distance < radius) {
            const magnetStrength = 1 - distance / radius;
            setPosition({
                x: distanceX * strength * magnetStrength,
                y: distanceY * strength * magnetStrength
            });
        } else {
            setPosition({ x: 0, y: 0 });
        }
    };

    const handleMouseLeave = () => {
        setPosition({ x: 0, y: 0 });
        setIsHovered(false);
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    return (
        <motion.button
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onMouseEnter={handleMouseEnter}
            onClick={onClick}
            animate={{
                x: position.x,
                y: position.y,
                scale: isHovered ? 1.05 : 1
            }}
            transition={{
                type: 'spring',
                stiffness: 350,
                damping: 15,
                mass: 0.5
            }}
            className={className}
            {...props}
        >
            <motion.span
                className="relative z-10 flex items-center gap-3"
                animate={{
                    x: position.x * 0.2,
                    y: position.y * 0.2
                }}
                transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 20
                }}
            >
                {children}
            </motion.span>

            {/* Glow effect on hover */}
            <motion.div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{
                    opacity: isHovered ? 1 : 0,
                    scale: isHovered ? 1.1 : 1
                }}
                transition={{ duration: 0.3 }}
                style={{
                    background: 'radial-gradient(circle, rgba(255, 59, 16, 0.3) 0%, transparent 70%)',
                    filter: 'blur(20px)'
                }}
            />

            {/* Ripple effect */}
            {isHovered && (
                <motion.div
                    className="absolute inset-0 rounded-2xl pointer-events-none"
                    initial={{ scale: 0.8, opacity: 0.5 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    style={{
                        border: '2px solid rgba(255, 59, 16, 0.5)'
                    }}
                />
            )}
        </motion.button>
    );
};

// Preset variants for common button styles
export const MagneticPrimaryButton = ({ children, ...props }) => (
    <MagneticButton
        className="relative flex items-center gap-3 px-8 py-4 rounded-2xl font-bold tracking-[0.15em] text-sm uppercase text-white overflow-hidden"
        style={{
            background: 'linear-gradient(135deg, #ff3b10, #ff5722)',
            boxShadow: '0 10px 40px rgba(255, 59, 16, 0.4)'
        }}
        {...props}
    >
        {children}
    </MagneticButton>
);

export const MagneticSecondaryButton = ({ children, ...props }) => (
    <MagneticButton
        className="relative flex items-center gap-3 backdrop-blur-md border border-white/25 px-8 py-4 rounded-2xl font-bold tracking-[0.15em] text-sm uppercase text-white overflow-hidden"
        style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
        {...props}
    >
        {children}
    </MagneticButton>
);
