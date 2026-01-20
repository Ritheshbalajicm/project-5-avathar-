import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, Twitter, Facebook, Link2, Check, X, Download } from 'lucide-react';

const SHARE_PLATFORMS = [
    {
        name: 'Twitter',
        icon: Twitter,
        color: '#1DA1F2',
        getUrl: (text, url) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
    },
    {
        name: 'Facebook',
        icon: Facebook,
        color: '#4267B2',
        getUrl: (text, url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
    }
];

export const SocialShareCard = ({
    title = "Avatar: Fire & Ash",
    description = "The fire rises. The ash falls. A new chapter in the saga of Pandora. Coming December 19, 2025.",
    imageUrl = "/assets/hero_v2.png",
    pageUrl = typeof window !== 'undefined' ? window.location.href : ''
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(pageUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const shareText = `${title} - ${description}`;

    return (
        <>
            {/* Share Button */}
            <motion.button
                onClick={() => setIsOpen(true)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:border-magma-red hover:bg-white/10 transition-all"
            >
                <Share2 size={16} />
                Share
            </motion.button>

            {/* Share Modal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[500] flex items-center justify-center p-4"
                        onClick={() => setIsOpen(false)}
                    >
                        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-md rounded-2xl border border-white/10 overflow-hidden"
                            style={{ backgroundColor: '#0a0a0c' }}
                        >
                            {/* Header */}
                            <div className="p-6 border-b border-white/10">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-xl font-bold text-white">Share</h3>
                                    <button
                                        onClick={() => setIsOpen(false)}
                                        className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>
                            </div>

                            {/* Preview Card */}
                            <div className="p-6">
                                <div className="rounded-xl border border-white/10 overflow-hidden mb-6" style={{ backgroundColor: '#141418' }}>
                                    <div className="aspect-video relative">
                                        <img
                                            src={imageUrl}
                                            alt={title}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                        <div className="absolute bottom-4 left-4 right-4">
                                            <p className="text-magma-red text-xs font-bold tracking-widest uppercase mb-1">Coming Soon</p>
                                            <h4 className="text-white font-bold text-lg">{title}</h4>
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <p className="text-white/60 text-sm">{description}</p>
                                    </div>
                                </div>

                                {/* Share Options */}
                                <div className="flex gap-3 mb-4">
                                    {SHARE_PLATFORMS.map((platform) => (
                                        <motion.a
                                            key={platform.name}
                                            href={platform.getUrl(shareText, pageUrl)}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-white/10 text-white font-medium transition-all hover:border-white/30"
                                            style={{ backgroundColor: `${platform.color}20` }}
                                        >
                                            <platform.icon size={18} style={{ color: platform.color }} />
                                            {platform.name}
                                        </motion.a>
                                    ))}
                                </div>

                                {/* Copy Link */}
                                <motion.button
                                    onClick={copyToClipboard}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${copied
                                            ? 'border-green-500 bg-green-500/20 text-green-400'
                                            : 'border-white/10 bg-white/5 text-white hover:border-white/30'
                                        }`}
                                >
                                    {copied ? (
                                        <>
                                            <Check size={18} />
                                            Copied!
                                        </>
                                    ) : (
                                        <>
                                            <Link2 size={18} />
                                            Copy Link
                                        </>
                                    )}
                                </motion.button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

// Floating share button for the page
export const FloatingShareButton = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            className="fixed bottom-24 right-6 z-50"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2 }}
        >
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-magma-red to-ember-orange flex items-center justify-center text-white shadow-lg"
                style={{ boxShadow: '0 4px 20px rgba(255, 59, 16, 0.4)' }}
            >
                <Share2 size={20} />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.8 }}
                        className="absolute bottom-16 right-0 flex flex-col gap-2"
                    >
                        {SHARE_PLATFORMS.map((platform, i) => (
                            <motion.a
                                key={platform.name}
                                href={platform.getUrl("Check out Avatar: Fire & Ash!", window.location.href)}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                whileHover={{ scale: 1.1, x: -5 }}
                                className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg"
                                style={{ backgroundColor: platform.color }}
                            >
                                <platform.icon size={18} />
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};
