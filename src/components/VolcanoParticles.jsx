import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Reduced particle count for better performance
const PARTICLE_COUNT = 60;

const Particles = () => {
    const meshRef = useRef();
    const particlesData = useMemo(() => {
        const positions = new Float32Array(PARTICLE_COUNT * 3);
        const colors = new Float32Array(PARTICLE_COUNT * 3);
        const speeds = new Float32Array(PARTICLE_COUNT);
        const offsets = new Float32Array(PARTICLE_COUNT);

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 1] = Math.random() * -15 - 5;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

            // Fire colors
            const colorChoice = Math.random();
            if (colorChoice < 0.5) {
                colors[i * 3] = 1.0;
                colors[i * 3 + 1] = 0.3;
                colors[i * 3 + 2] = 0.0;
            } else {
                colors[i * 3] = 1.0;
                colors[i * 3 + 1] = 0.6;
                colors[i * 3 + 2] = 0.1;
            }

            speeds[i] = Math.random() * 2 + 1.5;
            offsets[i] = Math.random() * Math.PI * 2;
        }

        return { positions, colors, speeds, offsets };
    }, []);

    useFrame((state) => {
        if (!meshRef.current) return;

        const positions = meshRef.current.geometry.attributes.position.array;
        const time = state.clock.elapsedTime;

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            const i3 = i * 3;
            const speed = particlesData.speeds[i];
            const offset = particlesData.offsets[i];

            // Rise upward faster
            positions[i3 + 1] += speed * 0.04;

            // Subtle horizontal drift
            positions[i3] += Math.sin(time * 0.3 + offset) * 0.008;

            // Reset when particle goes too high
            if (positions[i3 + 1] > 15) {
                positions[i3] = (Math.random() - 0.5) * 20;
                positions[i3 + 1] = -10 - Math.random() * 5;
                positions[i3 + 2] = (Math.random() - 0.5) * 10;
            }
        }

        meshRef.current.geometry.attributes.position.needsUpdate = true;
    });

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={PARTICLE_COUNT}
                    array={particlesData.positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={PARTICLE_COUNT}
                    array={particlesData.colors}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.18}
                vertexColors
                transparent
                opacity={0.7}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                sizeAttenuation
            />
        </points>
    );
};

export const VolcanoParticles = ({ className = '' }) => {
    return (
        <div className={`absolute inset-0 pointer-events-none ${className}`} style={{ zIndex: 1 }}>
            <Canvas
                camera={{ position: [0, 0, 10], fov: 60 }}
                gl={{
                    alpha: true,
                    antialias: false, // Disable antialiasing for performance
                    powerPreference: 'high-performance'
                }}
                style={{ background: 'transparent' }}
                dpr={[1, 1.5]} // Limit pixel ratio for performance
                frameloop="always"
            >
                <Particles />
            </Canvas>
        </div>
    );
};
