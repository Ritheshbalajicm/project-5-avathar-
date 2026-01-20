import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Flame, Wind, Thermometer, Droplets, Activity, Sun, Moon } from 'lucide-react';

// Fictional Pandora weather data
const generateWeather = () => {
    const conditions = [
        { name: 'Ash Storm', icon: Cloud, severity: 'high', color: '#ff3b10' },
        { name: 'Volcanic Surge', icon: Flame, severity: 'extreme', color: '#ff5722' },
        { name: 'Ember Rain', icon: Droplets, severity: 'moderate', color: '#ff9500' },
        { name: 'Thermal Winds', icon: Wind, severity: 'low', color: '#00e5ff' },
        { name: 'Clear Glow', icon: Sun, severity: 'calm', color: '#22c55e' }
    ];

    const condition = conditions[Math.floor(Math.random() * conditions.length)];
    const hour = new Date().getHours();
    const isNight = hour < 6 || hour > 18;

    return {
        condition,
        temperature: Math.floor(Math.random() * 200 + 600), // 600-800 Kelvin
        humidity: Math.floor(Math.random() * 40 + 10), // 10-50%
        windSpeed: Math.floor(Math.random() * 150 + 20), // 20-170 km/h
        volcanicIndex: Math.floor(Math.random() * 10 + 1), // 1-10
        bioluminescence: Math.floor(Math.random() * 100), // 0-100%
        isNight,
        ashLevel: ['Low', 'Moderate', 'High', 'Extreme'][Math.floor(Math.random() * 4)]
    };
};

const StatItem = ({ icon: Icon, label, value, color = 'text-white' }) => (
    <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-white/5">
            <Icon size={16} className="text-white/60" />
        </div>
        <div>
            <p className="text-[10px] uppercase tracking-widest text-white/40">{label}</p>
            <p className={`font-bold ${color}`}>{value}</p>
        </div>
    </div>
);

export const PandoraWeather = ({ compact = false }) => {
    const [weather, setWeather] = useState(generateWeather());
    const [lastUpdated, setLastUpdated] = useState(new Date());

    useEffect(() => {
        const interval = setInterval(() => {
            setWeather(generateWeather());
            setLastUpdated(new Date());
        }, 30000); // Update every 30 seconds

        return () => clearInterval(interval);
    }, []);

    const getSeverityColor = (severity) => {
        switch (severity) {
            case 'extreme': return 'text-red-500';
            case 'high': return 'text-orange-500';
            case 'moderate': return 'text-yellow-500';
            case 'low': return 'text-cyan-400';
            case 'calm': return 'text-green-400';
            default: return 'text-white';
        }
    };

    if (compact) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-3 px-4 py-2 rounded-full backdrop-blur-md border border-white/10"
                style={{ backgroundColor: 'rgba(20, 20, 24, 0.9)' }}
            >
                <weather.condition.icon size={16} style={{ color: weather.condition.color }} />
                <span className="text-white text-sm font-bold">{weather.temperature}°K</span>
                <span className="text-white/40 text-xs">{weather.condition.name}</span>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative p-6 rounded-2xl border border-white/10 overflow-hidden"
            style={{
                background: 'linear-gradient(145deg, rgba(20, 20, 24, 0.95), rgba(10, 10, 12, 0.98))'
            }}
        >
            {/* Background Effect */}
            <motion.div
                className="absolute -top-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
                style={{
                    background: `radial-gradient(circle, ${weather.condition.color}30 0%, transparent 70%)`,
                    filter: 'blur(30px)'
                }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Header */}
            <div className="flex items-center justify-between mb-6 relative">
                <div className="flex items-center gap-3">
                    <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="p-3 rounded-xl"
                        style={{ backgroundColor: `${weather.condition.color}20` }}
                    >
                        <weather.condition.icon size={24} style={{ color: weather.condition.color }} />
                    </motion.div>
                    <div>
                        <h4 className="text-white font-bold text-lg">Pandora Weather</h4>
                        <p className="text-white/40 text-xs">Mangkwan Highlands</p>
                    </div>
                </div>
                {weather.isNight ? (
                    <Moon size={20} className="text-purple-400" />
                ) : (
                    <Sun size={20} className="text-amber-400" />
                )}
            </div>

            {/* Main Condition */}
            <div className="flex items-end justify-between mb-6">
                <div>
                    <p className="text-5xl font-bold text-white mb-1">{weather.temperature}°K</p>
                    <p className={`text-lg font-bold ${getSeverityColor(weather.condition.severity)}`}>
                        {weather.condition.name}
                    </p>
                </div>
                <div className="text-right">
                    <p className="text-xs text-white/40 uppercase tracking-widest">Ash Level</p>
                    <p className={`font-bold ${weather.ashLevel === 'Extreme' ? 'text-red-500' : weather.ashLevel === 'High' ? 'text-orange-500' : 'text-white'}`}>
                        {weather.ashLevel}
                    </p>
                </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-6" />

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                <StatItem
                    icon={Wind}
                    label="Wind Speed"
                    value={`${weather.windSpeed} km/h`}
                />
                <StatItem
                    icon={Droplets}
                    label="Humidity"
                    value={`${weather.humidity}%`}
                />
                <StatItem
                    icon={Activity}
                    label="Volcanic Index"
                    value={`${weather.volcanicIndex}/10`}
                    color={weather.volcanicIndex > 7 ? 'text-red-400' : 'text-white'}
                />
                <StatItem
                    icon={Thermometer}
                    label="Bioluminescence"
                    value={`${weather.bioluminescence}%`}
                    color={weather.bioluminescence > 70 ? 'text-cyan-400' : 'text-white'}
                />
            </div>

            {/* Last Updated */}
            <p className="text-center text-[10px] text-white/30 mt-6 uppercase tracking-widest">
                Updated {lastUpdated.toLocaleTimeString()}
            </p>
        </motion.div>
    );
};
