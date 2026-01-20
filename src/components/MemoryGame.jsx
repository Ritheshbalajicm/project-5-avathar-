import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, Trophy } from 'lucide-react';

const cardImages = [
    { id: 1, name: 'Jake', img: '/assets/jake_ash.png' },
    { id: 2, name: 'Varang', img: '/assets/varang_ash.png' },
    { id: 3, name: 'Neytiri', img: '/assets/neytiri_ash.png' },
    { id: 4, name: 'Village', img: '/assets/media_village.png' },
    { id: 5, name: 'Underwater', img: '/assets/media_underwater.png' },
    { id: 6, name: 'World', img: '/assets/world_v2.png' },
];

const shuffleCards = () => {
    const cards = [...cardImages, ...cardImages]
        .map((card, index) => ({ ...card, uniqueId: index }))
        .sort(() => Math.random() - 0.5);
    return cards;
};

export const MemoryGame = ({ isOpen, onClose }) => {
    const [cards, setCards] = useState([]);
    const [flipped, setFlipped] = useState([]);
    const [matched, setMatched] = useState([]);
    const [moves, setMoves] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        if (isOpen) {
            resetGame();
        }
    }, [isOpen]);

    const resetGame = () => {
        setCards(shuffleCards());
        setFlipped([]);
        setMatched([]);
        setMoves(0);
        setIsComplete(false);
    };

    const handleCardClick = (index) => {
        if (flipped.length === 2) return;
        if (flipped.includes(index)) return;
        if (matched.includes(cards[index].id)) return;

        const newFlipped = [...flipped, index];
        setFlipped(newFlipped);

        if (newFlipped.length === 2) {
            setMoves(moves + 1);
            const [first, second] = newFlipped;

            if (cards[first].id === cards[second].id) {
                const newMatched = [...matched, cards[first].id];
                setMatched(newMatched);
                setFlipped([]);

                if (newMatched.length === cardImages.length) {
                    setIsComplete(true);
                }
            } else {
                setTimeout(() => setFlipped([]), 1000);
            }
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[500] flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <div className="absolute inset-0 backdrop-blur-xl" style={{ backgroundColor: 'rgba(3, 3, 4, 0.92)' }} />

                    <motion.div
                        initial={{ scale: 0.9, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative border border-white/10 rounded-3xl w-full max-w-2xl overflow-hidden"
                        style={{ backgroundColor: '#0a0a0c' }}
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <h3 className="text-xl font-cinematic font-bold text-white">Memory Match</h3>
                            <div className="flex items-center gap-4">
                                <span className="text-white/60 text-sm">Moves: <span className="text-magma-red font-bold">{moves}</span></span>
                                <button onClick={resetGame} className="text-white/40 hover:text-white">
                                    <RotateCcw size={20} />
                                </button>
                                <button onClick={onClose} className="text-white/40 hover:text-white">
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        <div className="p-6">
                            {isComplete ? (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <div className="w-20 h-20 rounded-full bg-magma-red/20 flex items-center justify-center mx-auto mb-6">
                                        <Trophy className="text-magma-red" size={40} />
                                    </div>
                                    <h4 className="text-2xl font-bold text-white mb-2">Congratulations!</h4>
                                    <p className="text-white/60 mb-6">Completed in {moves} moves</p>
                                    <button
                                        onClick={resetGame}
                                        className="px-6 py-3 bg-magma-red rounded-xl text-white font-bold"
                                    >
                                        Play Again
                                    </button>
                                </motion.div>
                            ) : (
                                <div className="grid grid-cols-4 gap-3">
                                    {cards.map((card, index) => {
                                        const isFlipped = flipped.includes(index) || matched.includes(card.id);
                                        return (
                                            <motion.div
                                                key={card.uniqueId}
                                                onClick={() => handleCardClick(index)}
                                                className="aspect-square cursor-pointer"
                                                style={{ perspective: '1000px' }}
                                            >
                                                <motion.div
                                                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="relative w-full h-full"
                                                    style={{ transformStyle: 'preserve-3d' }}
                                                >
                                                    {/* Card Back */}
                                                    <div
                                                        className="absolute inset-0 rounded-xl bg-gradient-to-br from-magma-red/20 to-volcanic-black border border-white/10 flex items-center justify-center"
                                                        style={{ backfaceVisibility: 'hidden' }}
                                                    >
                                                        <span className="text-3xl text-magma-red/30">?</span>
                                                    </div>

                                                    {/* Card Front */}
                                                    <div
                                                        className="absolute inset-0 rounded-xl overflow-hidden border-2 border-magma-red"
                                                        style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                                                    >
                                                        <img src={card.img} alt={card.name} className="w-full h-full object-cover" />
                                                    </div>
                                                </motion.div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
