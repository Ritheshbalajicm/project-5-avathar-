import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, RefreshCw, Copy, Check } from 'lucide-react';

const PREFIXES = [
    'Tsu', 'Ney', 'Mo', 'Ey', 'Tor', 'Lo', 'Rut', 'Zey', 'Ke', 'Ni',
    'Ta', 'Ve', 'Aw', 'Ix', 'Olo', 'Txe', 'Sä', 'Pay', 'Mun', 'Tìr'
];

const MIDDLES = [
    'ey', 'ak', 'an', 'uk', 'wa', 'ti', 'la', 're', 'yo', 'na',
    'tu', 'ke', 'ri', 'nu', 'pey', 'txu', 'vay', 'lok', 'ran', 'min'
];

const SUFFIXES = [
    'iri', 'am', 'uk', 'ti', 'an', 'on', 'ey', 'wa', 'lu', 'te',
    'txan', 'kur', 'pxi', 'nìm', 'sang', 'vin', 'ket', 'yaw', 'tìl', 'rey'
];

const TITLES = [
    'the Fearless', 'of the Deep Waters', 'Ember Born', 'Spirit Walker',
    'Sky Hunter', 'Dreamwalker', 'Storm Rider', 'Flame Keeper',
    'Forest Guardian', 'Wave Dancer', 'Ash Wanderer', 'Star Seeker'
];

const generateName = (seed = '') => {
    const seedHash = seed.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

    const prefix = PREFIXES[(seedHash * 7) % PREFIXES.length];
    const middle = MIDDLES[(seedHash * 13) % MIDDLES.length];
    const suffix = SUFFIXES[(seedHash * 23) % SUFFIXES.length];
    const title = TITLES[(seedHash * 31) % TITLES.length];

    return {
        name: `${prefix}'${middle}${suffix}`,
        title
    };
};

export const AvatarNameGenerator = ({ compact = false }) => {
    const [inputName, setInputName] = useState('');
    const [generatedName, setGeneratedName] = useState(null);
    const [copied, setCopied] = useState(false);

    const handleGenerate = () => {
        const seed = inputName || String(Date.now());
        setGeneratedName(generateName(seed));
    };

    const handleCopy = () => {
        if (generatedName) {
            navigator.clipboard.writeText(`${generatedName.name}, ${generatedName.title}`);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (compact) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 rounded-2xl border border-white/10"
                style={{
                    background: 'linear-gradient(145deg, rgba(20, 20, 24, 0.9), rgba(10, 10, 12, 0.95))'
                }}
            >
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-magma-red/20">
                        <Sparkles size={18} className="text-magma-red" />
                    </div>
                    <h4 className="text-white font-bold">Na'vi Name Generator</h4>
                </div>

                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Enter your name..."
                        value={inputName}
                        onChange={(e) => setInputName(e.target.value)}
                        className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-magma-red/50"
                    />
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleGenerate}
                        className="px-4 py-2 rounded-lg bg-magma-red text-white font-bold text-sm"
                    >
                        <Sparkles size={16} />
                    </motion.button>
                </div>

                {generatedName && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-4 p-4 rounded-lg bg-black/30 border border-magma-red/20"
                    >
                        <p className="text-2xl font-bold text-white" style={{ fontFamily: "'Cinzel Decorative', serif" }}>
                            {generatedName.name}
                        </p>
                        <p className="text-magma-red text-sm italic">{generatedName.title}</p>
                    </motion.div>
                )}
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative p-8 rounded-3xl border border-white/10 overflow-hidden"
            style={{
                background: 'linear-gradient(145deg, rgba(20, 20, 24, 0.95), rgba(10, 10, 12, 0.98))'
            }}
        >
            {/* Background Glow */}
            <div
                className="absolute -top-20 -right-20 w-60 h-60 rounded-full pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(255, 59, 16, 0.15) 0%, transparent 70%)',
                    filter: 'blur(40px)'
                }}
            />

            {/* Header */}
            <div className="relative flex items-center gap-4 mb-8">
                <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="p-4 rounded-2xl"
                    style={{ background: 'linear-gradient(135deg, #ff3b10, #ff5722)' }}
                >
                    <Sparkles size={28} className="text-white" />
                </motion.div>
                <div>
                    <h3 className="text-2xl font-bold text-white">Na'vi Name Generator</h3>
                    <p className="text-white/50 text-sm">Discover your Pandoran identity</p>
                </div>
            </div>

            {/* Input */}
            <div className="relative mb-6">
                <input
                    type="text"
                    placeholder="Enter your Earth name..."
                    value={inputName}
                    onChange={(e) => setInputName(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white text-lg placeholder-white/30 focus:outline-none focus:border-magma-red/50 transition-colors"
                />
            </div>

            {/* Generate Button */}
            <motion.button
                whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(255, 59, 16, 0.4)' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGenerate}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-xl font-bold tracking-widest text-sm uppercase text-white"
                style={{
                    background: 'linear-gradient(135deg, #ff3b10, #ff5722)',
                    boxShadow: '0 10px 30px rgba(255, 59, 16, 0.3)'
                }}
            >
                <RefreshCw size={18} />
                Generate My Na'vi Name
            </motion.button>

            {/* Result */}
            {generatedName && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-8 relative"
                >
                    <div
                        className="p-8 rounded-2xl border border-magma-red/30 text-center"
                        style={{
                            background: 'linear-gradient(145deg, rgba(255, 59, 16, 0.1), rgba(0, 0, 0, 0.3))'
                        }}
                    >
                        <p className="text-white/50 text-xs uppercase tracking-widest mb-2">Your Na'vi Name</p>
                        <h2
                            className="text-4xl md:text-5xl font-bold text-white mb-3"
                            style={{
                                fontFamily: "'Cinzel Decorative', serif",
                                textShadow: '0 0 30px rgba(255, 59, 16, 0.3)'
                            }}
                        >
                            {generatedName.name}
                        </h2>
                        <p className="text-xl text-magma-red italic">{generatedName.title}</p>

                        {/* Copy Button */}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleCopy}
                            className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white/60 text-sm hover:text-white transition-colors"
                        >
                            {copied ? (
                                <>
                                    <Check size={14} className="text-green-400" />
                                    Copied!
                                </>
                            ) : (
                                <>
                                    <Copy size={14} />
                                    Copy Name
                                </>
                            )}
                        </motion.button>
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};
