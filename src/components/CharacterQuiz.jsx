import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Sparkles, RotateCcw } from 'lucide-react';

const questions = [
    {
        question: "When facing danger, you prefer to...",
        options: [
            { text: "Lead from the front", scores: { jake: 3, varang: 2, neytiri: 1 } },
            { text: "Use strategy and stealth", scores: { jake: 1, varang: 3, neytiri: 2 } },
            { text: "Connect with nature for guidance", scores: { jake: 1, varang: 1, neytiri: 3 } },
            { text: "Protect those weaker than you", scores: { jake: 2, varang: 1, neytiri: 2 } }
        ]
    },
    {
        question: "Your ideal home environment is...",
        options: [
            { text: "High in the trees, close to the sky", scores: { jake: 2, varang: 1, neytiri: 3 } },
            { text: "Near volcanic heat and power", scores: { jake: 1, varang: 3, neytiri: 1 } },
            { text: "Wherever my family is", scores: { jake: 3, varang: 1, neytiri: 2 } },
            { text: "A sacred, spiritual place", scores: { jake: 1, varang: 2, neytiri: 3 } }
        ]
    },
    {
        question: "In a conflict, you value most...",
        options: [
            { text: "Victory at any cost", scores: { jake: 1, varang: 3, neytiri: 1 } },
            { text: "Protecting the innocent", scores: { jake: 3, varang: 1, neytiri: 2 } },
            { text: "Maintaining balance", scores: { jake: 1, varang: 2, neytiri: 3 } },
            { text: "Proving your strength", scores: { jake: 2, varang: 3, neytiri: 1 } }
        ]
    },
    {
        question: "Your greatest strength is...",
        options: [
            { text: "Adaptability and learning", scores: { jake: 3, varang: 1, neytiri: 2 } },
            { text: "Raw power and endurance", scores: { jake: 2, varang: 3, neytiri: 1 } },
            { text: "Spiritual connection", scores: { jake: 1, varang: 1, neytiri: 3 } },
            { text: "Combat mastery", scores: { jake: 2, varang: 3, neytiri: 2 } }
        ]
    }
];

const results = {
    jake: {
        name: "Jake Sully",
        title: "The Adaptive Warrior",
        img: "/assets/jake_ash.png",
        desc: "Like Jake, you're adaptable, brave, and willing to sacrifice everything for those you love. You bridge worlds and bring people together."
    },
    varang: {
        name: "Varang",
        title: "The Ash Leader",
        img: "/assets/varang_ash.png",
        desc: "Like Varang, you're powerful, strategic, and unafraid to make hard decisions. Your strength is legendary and your resolve is unbreakable."
    },
    neytiri: {
        name: "Neytiri",
        title: "The Spiritual Guardian",
        img: "/assets/neytiri_ash.png",
        desc: "Like Neytiri, you have a deep spiritual connection and fierce protective instincts. You see the world through eyes of wonder and wisdom."
    }
};

export const CharacterQuiz = ({ isOpen, onClose }) => {
    const [currentQ, setCurrentQ] = useState(0);
    const [scores, setScores] = useState({ jake: 0, varang: 0, neytiri: 0 });
    const [result, setResult] = useState(null);

    const handleAnswer = (option) => {
        const newScores = {
            jake: scores.jake + option.scores.jake,
            varang: scores.varang + option.scores.varang,
            neytiri: scores.neytiri + option.scores.neytiri
        };
        setScores(newScores);

        if (currentQ < questions.length - 1) {
            setCurrentQ(currentQ + 1);
        } else {
            // Calculate result
            const winner = Object.entries(newScores).reduce((a, b) => a[1] > b[1] ? a : b)[0];
            setResult(results[winner]);
        }
    };

    const restart = () => {
        setCurrentQ(0);
        setScores({ jake: 0, varang: 0, neytiri: 0 });
        setResult(null);
    };

    const resetAndClose = () => {
        restart();
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[500] flex items-center justify-center p-4"
                    onClick={resetAndClose}
                >
                    <div className="absolute inset-0 backdrop-blur-xl" style={{ backgroundColor: 'rgba(3, 3, 4, 0.92)' }} />

                    <motion.div
                        initial={{ scale: 0.9, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden"
                        style={{ backgroundColor: '#0a0a0c' }}
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <Sparkles className="text-magma-red" size={24} />
                                <h3 className="text-xl font-cinematic font-bold text-white">Which Na'vi Are You?</h3>
                            </div>
                            <button onClick={resetAndClose} className="text-white/40 hover:text-white">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6">
                            <AnimatePresence mode="wait">
                                {!result ? (
                                    <motion.div
                                        key={currentQ}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        {/* Progress */}
                                        <div className="flex gap-1 mb-6">
                                            {questions.map((_, i) => (
                                                <div key={i} className={`flex-1 h-1 rounded-full ${i <= currentQ ? 'bg-magma-red' : 'bg-white/10'}`} />
                                            ))}
                                        </div>

                                        <p className="text-white/40 text-xs uppercase tracking-widest mb-2">Question {currentQ + 1} of {questions.length}</p>
                                        <h4 className="text-xl text-white font-bold mb-6">{questions[currentQ].question}</h4>

                                        <div className="space-y-3">
                                            {questions[currentQ].options.map((opt, i) => (
                                                <motion.button
                                                    key={i}
                                                    whileHover={{ x: 10 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    onClick={() => handleAnswer(opt)}
                                                    className="w-full p-4 text-left bg-white/5 rounded-xl border border-white/5 hover:border-magma-red/50 text-white transition-colors flex justify-between items-center group"
                                                >
                                                    <span>{opt.text}</span>
                                                    <ChevronRight size={16} className="text-white/20 group-hover:text-magma-red" />
                                                </motion.button>
                                            ))}
                                        </div>
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="result"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center"
                                    >
                                        <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-magma-red shadow-[0_0_30px_rgba(255,42,0,0.3)]">
                                            <img src={result.img} alt={result.name} className="w-full h-full object-cover" />
                                        </div>
                                        <p className="text-magma-red text-xs uppercase tracking-widest mb-1">You are...</p>
                                        <h4 className="text-3xl font-cinematic font-bold text-white mb-2">{result.name}</h4>
                                        <p className="text-white/60 text-sm mb-2">{result.title}</p>
                                        <p className="text-white/40 text-sm mb-6">{result.desc}</p>

                                        <button
                                            onClick={restart}
                                            className="flex items-center gap-2 mx-auto px-6 py-3 bg-white/5 rounded-xl text-white text-sm font-bold hover:bg-white/10 transition-colors"
                                        >
                                            <RotateCcw size={16} />
                                            Take Again
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
