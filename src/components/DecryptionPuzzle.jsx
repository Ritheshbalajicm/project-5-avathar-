import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, Unlock, Terminal } from 'lucide-react';

const SECRET_CODE = [2, 0, 2, 5]; // The year of Fire & Ash

export const DecryptionPuzzle = ({ isOpen, onClose, onSuccess }) => {
    const [input, setInput] = useState([null, null, null, null]);
    const [activeSlot, setActiveSlot] = useState(0);
    const [status, setStatus] = useState('idle'); // idle, success, fail
    const [attempts, setAttempts] = useState(3);

    useEffect(() => {
        if (isOpen) {
            setInput([null, null, null, null]);
            setActiveSlot(0);
            setStatus('idle');
        }
    }, [isOpen]);

    const handleNumber = (num) => {
        if (status !== 'idle') return;

        const newInput = [...input];
        newInput[activeSlot] = num;
        setInput(newInput);

        if (activeSlot < 3) {
            setActiveSlot(activeSlot + 1);
        }
    };

    const handleSubmit = () => {
        const isCorrect = input.every((n, i) => n === SECRET_CODE[i]);

        if (isCorrect) {
            setStatus('success');
            setTimeout(() => {
                onSuccess?.();
                onClose();
            }, 2000);
        } else {
            setStatus('fail');
            setAttempts(attempts - 1);
            setTimeout(() => {
                setStatus('idle');
                setInput([null, null, null, null]);
                setActiveSlot(0);
                if (attempts <= 1) {
                    onClose();
                }
            }, 1500);
        }
    };

    const handleClear = () => {
        setInput([null, null, null, null]);
        setActiveSlot(0);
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
                    <div className="absolute inset-0 backdrop-blur-xl" style={{ backgroundColor: 'rgba(3, 3, 4, 0.95)' }} />

                    <motion.div
                        initial={{ scale: 0.9, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative border rounded-2xl w-full max-w-md overflow-hidden"
                        style={{ backgroundColor: '#0a0a0c', borderColor: 'rgba(255, 59, 16, 0.3)' }}
                    >
                        {/* Terminal Header */}
                        <div className="bg-magma-red/10 p-4 border-b border-magma-red/30 flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <Terminal className="text-magma-red" size={20} />
                                <span className="text-magma-red font-mono text-sm">CLASSIFIED_ACCESS.exe</span>
                            </div>
                            <button onClick={onClose} className="text-white/40 hover:text-white">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="p-6">
                            {/* Status Icon */}
                            <div className="flex justify-center mb-6">
                                <motion.div
                                    animate={{
                                        scale: status === 'success' ? [1, 1.2, 1] : 1,
                                        rotate: status === 'fail' ? [0, -10, 10, 0] : 0
                                    }}
                                    className={`w-16 h-16 rounded-full flex items-center justify-center ${status === 'success' ? 'bg-green-500/20' :
                                        status === 'fail' ? 'bg-red-500/20' : 'bg-white/5'
                                        }`}
                                >
                                    {status === 'success' ? (
                                        <Unlock className="text-green-400" size={32} />
                                    ) : (
                                        <Lock className={status === 'fail' ? 'text-red-400' : 'text-magma-red'} size={32} />
                                    )}
                                </motion.div>
                            </div>

                            <p className="text-center text-white/60 text-sm mb-6 font-mono">
                                {status === 'success' ? '> ACCESS GRANTED' :
                                    status === 'fail' ? '> ACCESS DENIED' :
                                        '> ENTER 4-DIGIT ACCESS CODE'}
                            </p>

                            {/* Code Input Display */}
                            <div className="flex justify-center gap-3 mb-6">
                                {input.map((digit, i) => (
                                    <motion.div
                                        key={i}
                                        animate={{ scale: activeSlot === i ? 1.1 : 1 }}
                                        className={`w-14 h-16 rounded-lg border-2 flex items-center justify-center text-2xl font-mono font-bold ${activeSlot === i ? 'border-magma-red text-magma-red' : 'border-white/20 text-white'
                                            } ${status === 'success' ? 'border-green-400 text-green-400' : ''} ${status === 'fail' ? 'border-red-400 text-red-400' : ''}`}
                                    >
                                        {digit !== null ? digit : ''}
                                    </motion.div>
                                ))}
                            </div>

                            {/* Keypad */}
                            <div className="grid grid-cols-3 gap-2 mb-4">
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                    <motion.button
                                        key={num}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleNumber(num)}
                                        className="p-4 rounded-lg bg-white/5 text-white font-mono text-xl hover:bg-white/10 transition-colors"
                                    >
                                        {num}
                                    </motion.button>
                                ))}
                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleClear}
                                    className="p-4 rounded-lg bg-red-500/10 text-red-400 font-mono text-sm hover:bg-red-500/20 transition-colors"
                                >
                                    CLR
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => handleNumber(0)}
                                    className="p-4 rounded-lg bg-white/5 text-white font-mono text-xl hover:bg-white/10 transition-colors"
                                >
                                    0
                                </motion.button>
                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleSubmit}
                                    disabled={input.includes(null)}
                                    className="p-4 rounded-lg bg-magma-red/20 text-magma-red font-mono text-sm hover:bg-magma-red/30 transition-colors disabled:opacity-50"
                                >
                                    ENTER
                                </motion.button>
                            </div>

                            <p className="text-center text-white/30 text-xs font-mono">
                                ATTEMPTS REMAINING: {attempts}
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
