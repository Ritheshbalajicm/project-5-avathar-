import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';

const Planet = () => {
    const meshRef = useRef();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.002;
            meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
        }
    });

    return (
        <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
            <mesh ref={meshRef}>
                <Sphere args={[2, 64, 64]}>
                    <MeshDistortMaterial
                        color="#1a0a0a"
                        attach="material"
                        distort={0.3}
                        speed={2}
                        roughness={0.4}
                        metalness={0.8}
                    />
                </Sphere>

                {/* Lava Glow Layer */}
                <Sphere args={[2.05, 32, 32]}>
                    <meshBasicMaterial
                        color="#ff2a00"
                        transparent
                        opacity={0.15}
                        wireframe
                    />
                </Sphere>

                {/* Atmosphere */}
                <Sphere args={[2.2, 32, 32]}>
                    <meshBasicMaterial
                        color="#ff4500"
                        transparent
                        opacity={0.05}
                    />
                </Sphere>
            </mesh>
        </Float>
    );
};

const AshRegionMarker = () => {
    const markerRef = useRef();

    useFrame((state) => {
        if (markerRef.current) {
            markerRef.current.position.x = Math.cos(state.clock.elapsedTime * 0.3) * 1.8;
            markerRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.3) * 1.8;
        }
    });

    return (
        <mesh ref={markerRef} position={[1.8, 0.5, 0]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshBasicMaterial color="#ff2a00" />
        </mesh>
    );
};

export const Planet3D = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="w-full h-[500px] relative"
        >
            <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                <ambientLight intensity={0.2} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#ff4500" />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00f2ff" />

                <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />

                <Planet />
                <AshRegionMarker />
            </Canvas>

            {/* Info Overlay */}
            <div className="absolute bottom-8 left-8 text-white">
                <p className="text-xs text-magma-red tracking-[0.5em] uppercase mb-2">Location</p>
                <h4 className="text-2xl font-bold">Mangkwan Highlands</h4>
                <p className="text-white/50 text-sm mt-1">Volcanic Region • Active</p>
            </div>

            {/* Corner Decoration */}
            <div className="absolute top-4 right-4 text-right">
                <p className="text-[10px] text-white/30 font-mono tracking-wider">PANDORA_SCAN_3D</p>
            </div>
        </motion.div>
    );
};
