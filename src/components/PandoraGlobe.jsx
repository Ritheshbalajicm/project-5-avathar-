import React, { useRef, useState, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Flame, Mountain, Droplet } from 'lucide-react';

// Hotspot locations
const HOTSPOTS = [
    {
        id: 'volcanic-core',
        name: 'Volcanic Core',
        icon: Flame,
        color: '#ff3b10',
        description: 'The heart of the Ash People territory. Constant volcanic activity shapes the landscape.',
        temp: '1200°K',
        danger: 'Extreme'
    },
    {
        id: 'mangkwan-highlands',
        name: 'Mangkwan Highlands',
        icon: Mountain,
        color: '#ff9500',
        description: 'Towering volcanic peaks that pierce the clouds, home to the highland clans.',
        temp: '750°K',
        danger: 'High'
    },
    {
        id: 'thermal-oasis',
        name: 'Thermal Oasis',
        icon: Droplet,
        color: '#00e5ff',
        description: 'Hidden geothermal springs with bioluminescent life forms.',
        temp: '320°K',
        danger: 'Moderate'
    },
    {
        id: 'obsidian-spires',
        name: 'Obsidian Spires',
        icon: MapPin,
        color: '#a855f7',
        description: 'Ancient volcanic glass formations resonating with mystical energy.',
        temp: '280°K',
        danger: 'Low'
    }
];

// Create procedural texture
const useProceduralTexture = () => {
    return useMemo(() => {
        const canvas = document.createElement('canvas');
        canvas.width = 1024;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');

        // Dark base
        const gradient = ctx.createLinearGradient(0, 0, 0, 512);
        gradient.addColorStop(0, '#1a0a05');
        gradient.addColorStop(0.5, '#2a1510');
        gradient.addColorStop(1, '#1a0a05');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 1024, 512);

        // Add volcanic craters/hotspots
        for (let i = 0; i < 80; i++) {
            const x = Math.random() * 1024;
            const y = Math.random() * 512;
            const radius = Math.random() * 40 + 15;

            const grd = ctx.createRadialGradient(x, y, 0, x, y, radius);
            grd.addColorStop(0, 'rgba(255, 100, 20, 0.9)');
            grd.addColorStop(0.3, 'rgba(255, 60, 10, 0.6)');
            grd.addColorStop(0.7, 'rgba(180, 40, 5, 0.3)');
            grd.addColorStop(1, 'transparent');

            ctx.fillStyle = grd;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }

        // Add magma rivers/veins
        ctx.strokeStyle = 'rgba(255, 120, 30, 0.5)';
        ctx.lineWidth = 3;
        for (let i = 0; i < 30; i++) {
            ctx.beginPath();
            let x = Math.random() * 1024;
            let y = Math.random() * 512;
            ctx.moveTo(x, y);

            for (let j = 0; j < 5; j++) {
                x += (Math.random() - 0.5) * 150;
                y += (Math.random() - 0.5) * 100;
                ctx.lineTo(x, y);
            }
            ctx.stroke();
        }

        // Add bright lava spots
        for (let i = 0; i < 40; i++) {
            const x = Math.random() * 1024;
            const y = Math.random() * 512;
            const radius = Math.random() * 8 + 3;

            const grd = ctx.createRadialGradient(x, y, 0, x, y, radius);
            grd.addColorStop(0, 'rgba(255, 200, 100, 1)');
            grd.addColorStop(0.5, 'rgba(255, 100, 20, 0.8)');
            grd.addColorStop(1, 'transparent');

            ctx.fillStyle = grd;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }

        // Add terrain variation (darker patches)
        for (let i = 0; i < 60; i++) {
            const x = Math.random() * 1024;
            const y = Math.random() * 512;
            const radius = Math.random() * 50 + 20;

            const grd = ctx.createRadialGradient(x, y, 0, x, y, radius);
            grd.addColorStop(0, 'rgba(10, 5, 0, 0.4)');
            grd.addColorStop(1, 'transparent');

            ctx.fillStyle = grd;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }

        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        return texture;
    }, []);
};

// Planet with texture
const Planet = () => {
    const meshRef = useRef();
    const glowRef = useRef();
    const texture = useProceduralTexture();

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += 0.003;
        }
        if (glowRef.current) {
            glowRef.current.rotation.y += 0.003;
            const pulse = Math.sin(state.clock.elapsedTime * 0.5) * 0.02 + 1;
            glowRef.current.scale.setScalar(1.08 * pulse);
        }
    });

    return (
        <group>
            {/* Main planet with texture */}
            <mesh ref={meshRef}>
                <sphereGeometry args={[2, 64, 64]} />
                <meshStandardMaterial
                    map={texture}
                    roughness={0.7}
                    metalness={0.1}
                    emissive="#ff3b10"
                    emissiveIntensity={0.2}
                    emissiveMap={texture}
                />
            </mesh>

            {/* Inner glow */}
            <mesh ref={glowRef} scale={1.08}>
                <sphereGeometry args={[2, 32, 32]} />
                <meshBasicMaterial
                    color="#ff4500"
                    transparent
                    opacity={0.15}
                    side={THREE.BackSide}
                />
            </mesh>

            {/* Outer atmosphere */}
            <mesh scale={1.15}>
                <sphereGeometry args={[2, 32, 32]} />
                <meshBasicMaterial
                    color="#ff2000"
                    transparent
                    opacity={0.08}
                    side={THREE.BackSide}
                />
            </mesh>
        </group>
    );
};

// Floating particles
const Particles = () => {
    const particlesRef = useRef();

    const particles = useMemo(() => {
        const positions = new Float32Array(80 * 3);
        for (let i = 0; i < 80; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.random() * Math.PI;
            const r = 2.8 + Math.random() * 1.5;
            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
        }
        return positions;
    }, []);

    useFrame((state) => {
        if (particlesRef.current) {
            particlesRef.current.rotation.y += 0.002;
            particlesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
        }
    });

    return (
        <points ref={particlesRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={80}
                    array={particles}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.06}
                color="#ffaa00"
                transparent
                opacity={0.8}
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
};

// Main component
export const PandoraGlobe = () => {
    const [activeHotspot, setActiveHotspot] = useState(null);

    return (
        <section className="py-24 relative overflow-hidden" style={{ backgroundColor: '#030304' }}>
            <div className="max-w-7xl mx-auto px-6 md:px-8">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <span className="text-magma-red text-xs font-bold tracking-[0.3em] uppercase">
                        Interactive Experience
                    </span>
                    <h2
                        className="text-4xl md:text-6xl font-bold text-white mt-4"
                        style={{ fontFamily: "'Cinzel Decorative', serif" }}
                    >
                        Explore Pandora
                    </h2>
                    <p className="text-white/50 mt-4 max-w-xl mx-auto">
                        Drag to rotate • Click locations to discover
                    </p>
                </motion.div>

                {/* Content */}
                <div className="grid lg:grid-cols-5 gap-8 items-center">
                    {/* Globe */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="lg:col-span-3 aspect-square relative rounded-3xl overflow-hidden border border-white/10"
                        style={{ backgroundColor: '#050505' }}
                    >
                        <Canvas
                            camera={{ position: [0, 0, 5.5], fov: 45 }}
                            gl={{ antialias: true, alpha: true }}
                        >
                            <ambientLight intensity={0.3} />
                            <pointLight position={[5, 5, 5]} intensity={1.2} color="#ff9500" />
                            <pointLight position={[-5, -5, -5]} intensity={0.4} color="#4488ff" />
                            <spotLight position={[0, 5, 0]} intensity={0.5} color="#ff6600" angle={0.5} />

                            <Planet />
                            <Particles />

                            <OrbitControls
                                enableZoom={false}
                                enablePan={false}
                                autoRotate
                                autoRotateSpeed={0.3}
                                minPolarAngle={Math.PI / 4}
                                maxPolarAngle={Math.PI * 3 / 4}
                            />
                        </Canvas>

                        {/* Corner labels */}
                        <div className="absolute top-4 left-4 text-white/40 text-[10px] font-mono uppercase tracking-wider">
                            Pandora System
                        </div>
                        <div className="absolute top-4 right-4 text-magma-red/60 text-[10px] font-mono">
                            ● Live
                        </div>
                        <div className="absolute bottom-4 left-4 text-white/30 text-[10px] font-mono">
                            Volcanic Region
                        </div>
                    </motion.div>

                    {/* Info Panel */}
                    <div className="lg:col-span-2">
                        <AnimatePresence mode="wait">
                            {activeHotspot ? (
                                <motion.div
                                    key={activeHotspot.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10"
                                >
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-4">
                                            <motion.div
                                                className="w-12 h-12 rounded-xl flex items-center justify-center"
                                                style={{ backgroundColor: activeHotspot.color }}
                                                animate={{ scale: [1, 1.1, 1] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                            >
                                                <activeHotspot.icon size={24} className="text-white" />
                                            </motion.div>
                                            <div>
                                                <h3 className="text-xl font-bold text-white">
                                                    {activeHotspot.name}
                                                </h3>
                                                <span
                                                    className="text-xs font-bold uppercase tracking-widest"
                                                    style={{ color: activeHotspot.color }}
                                                >
                                                    Location Details
                                                </span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setActiveHotspot(null)}
                                            className="p-2 rounded-full hover:bg-white/10 text-white/50 hover:text-white transition-colors"
                                        >
                                            <X size={18} />
                                        </button>
                                    </div>

                                    <p className="text-white/60 leading-relaxed mb-6">
                                        {activeHotspot.description}
                                    </p>

                                    <div className="grid grid-cols-2 gap-4">
                                        <motion.div
                                            className="bg-white/5 rounded-xl p-4"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.1 }}
                                        >
                                            <span className="text-[10px] text-white/40 uppercase tracking-widest">
                                                Surface Temp
                                            </span>
                                            <p className="text-2xl font-bold text-magma-red mt-1">
                                                {activeHotspot.temp}
                                            </p>
                                        </motion.div>
                                        <motion.div
                                            className="bg-white/5 rounded-xl p-4"
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: 0.2 }}
                                        >
                                            <span className="text-[10px] text-white/40 uppercase tracking-widest">
                                                Danger Level
                                            </span>
                                            <p className={`text-2xl font-bold mt-1 ${activeHotspot.danger === 'Extreme' ? 'text-red-500' :
                                                    activeHotspot.danger === 'High' ? 'text-orange-500' :
                                                        activeHotspot.danger === 'Moderate' ? 'text-yellow-500' :
                                                            'text-green-500'
                                                }`}>
                                                {activeHotspot.danger}
                                            </p>
                                        </motion.div>
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="w-full mt-6 py-3 rounded-xl font-bold text-white text-sm uppercase tracking-widest"
                                        style={{
                                            background: `linear-gradient(135deg, ${activeHotspot.color}, ${activeHotspot.color}88)`
                                        }}
                                    >
                                        Explore Region
                                    </motion.button>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="placeholder"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10"
                                >
                                    <motion.div
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="w-16 h-16 mx-auto mb-4 rounded-full bg-magma-red/20 flex items-center justify-center"
                                    >
                                        <MapPin size={28} className="text-magma-red" />
                                    </motion.div>
                                    <h3 className="text-xl font-bold text-white mb-2 text-center">
                                        Select a Location
                                    </h3>
                                    <p className="text-white/50 text-sm text-center mb-6">
                                        Click any location to explore Pandora's volcanic regions.
                                    </p>

                                    <div className="space-y-2">
                                        {HOTSPOTS.map((hotspot, i) => (
                                            <motion.button
                                                key={hotspot.id}
                                                onClick={() => setActiveHotspot(hotspot)}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                whileHover={{ x: 5, backgroundColor: 'rgba(255,255,255,0.1)' }}
                                                className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 transition-colors text-left group"
                                            >
                                                <div
                                                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
                                                    style={{ backgroundColor: `${hotspot.color}30` }}
                                                >
                                                    <hotspot.icon size={18} style={{ color: hotspot.color }} />
                                                </div>
                                                <div>
                                                    <span className="text-white font-medium group-hover:text-magma-red transition-colors block">
                                                        {hotspot.name}
                                                    </span>
                                                    <span className="text-white/40 text-xs">
                                                        {hotspot.temp} • {hotspot.danger}
                                                    </span>
                                                </div>
                                            </motion.button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};
