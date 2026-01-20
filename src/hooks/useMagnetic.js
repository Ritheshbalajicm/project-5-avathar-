import { useState, useEffect, useRef } from 'react';

export const useMagnetic = (strength = 0.5) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!ref.current) return;
            const { clientX, clientY } = e;
            const { left, top, width, height } = ref.current.getBoundingClientRect();
            const centerX = left + width / 2;
            const centerY = top + height / 2;

            const deltaX = clientX - centerX;
            const deltaY = clientY - centerY;

            const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2);
            const maxDistance = width * 1.5;

            if (distance < maxDistance) {
                setPosition({ x: deltaX * strength, y: deltaY * strength });
            } else {
                setPosition({ x: 0, y: 0 });
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [strength]);

    return { ref, x: position.x, y: position.y };
};
