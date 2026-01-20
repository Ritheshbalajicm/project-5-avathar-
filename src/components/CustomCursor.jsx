import React, { useState, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

export const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);
    const [isClicking, setIsClicking] = useState(false);

    const springConfig = { damping: 25, stiffness: 300 };
    const cursorX = useSpring(0, springConfig);
    const cursorY = useSpring(0, springConfig);

    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        const handleHover = (e) => {
            const isClickable = e.target.closest('button, a, [role="button"], input, textarea, select');
            setIsHovering(!!isClickable);
        };

        const handleMouseDown = () => setIsClicking(true);
        const handleMouseUp = () => setIsClicking(false);

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleHover);
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleHover);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [cursorX, cursorY]);

    return (
        <>
            {/* Outer Glow Ring */}
            <motion.div
                className="hidden md:block fixed rounded-full pointer-events-none z-[9999]"
                style={{
                    left: cursorX,
                    top: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                    width: isHovering ? 60 : 40,
                    height: isHovering ? 60 : 40,
                    border: `2px solid ${isHovering ? 'rgba(255, 59, 16, 0.6)' : 'rgba(255, 59, 16, 0.3)'}`,
                    boxShadow: isHovering
                        ? '0 0 20px rgba(255, 59, 16, 0.3), inset 0 0 10px rgba(255, 59, 16, 0.1)'
                        : '0 0 10px rgba(255, 59, 16, 0.15)',
                    transition: 'width 0.2s, height 0.2s, border-color 0.2s, box-shadow 0.2s'
                }}
            />

            {/* Inner Core */}
            <motion.div
                className="hidden md:block fixed rounded-full pointer-events-none z-[9999]"
                style={{
                    left: mousePosition.x,
                    top: mousePosition.y,
                    translateX: '-50%',
                    translateY: '-50%',
                    width: isClicking ? 6 : (isHovering ? 4 : 8),
                    height: isClicking ? 6 : (isHovering ? 4 : 8),
                    backgroundColor: '#ff3b10',
                    boxShadow: '0 0 12px rgba(255, 59, 16, 0.8), 0 0 24px rgba(255, 59, 16, 0.4)',
                    transition: 'width 0.15s, height 0.15s'
                }}
            />

            {/* Trail particles */}
            {isHovering && (
                <motion.div
                    className="hidden md:block fixed rounded-full pointer-events-none z-[9998]"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: [0, 0.3, 0], scale: [0.5, 1.5, 2] }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                    style={{
                        left: mousePosition.x,
                        top: mousePosition.y,
                        translateX: '-50%',
                        translateY: '-50%',
                        width: 30,
                        height: 30,
                        border: '1px solid rgba(255, 59, 16, 0.2)'
                    }}
                />
            )}
        </>
    );
};
