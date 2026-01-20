import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MapPin, Calendar, Clock, Ticket, CreditCard, ChevronRight } from 'lucide-react';

export const TicketModal = ({ isOpen, onClose }) => {
    const [step, setStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState(2);

    const dates = [
        { day: 'FRI', date: '19', month: 'DEC' },
        { day: 'SAT', date: '20', month: 'DEC' },
        { day: 'SUN', date: '21', month: 'DEC' },
        { day: 'MON', date: '22', month: 'DEC' },
    ];

    const times = ['10:30 AM', '2:00 PM', '5:30 PM', '9:00 PM', '11:30 PM'];

    const resetAndClose = () => {
        setStep(1);
        setSelectedDate(null);
        setSelectedTime(null);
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
                    {/* Backdrop */}
                    <div className="absolute inset-0 backdrop-blur-xl" style={{ backgroundColor: 'rgba(3, 3, 4, 0.92)' }} />

                    {/* Modal */}
                    <motion.div
                        initial={{ scale: 0.9, y: 50 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 50 }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden"
                        style={{ backgroundColor: '#0a0a0c' }}
                    >
                        {/* Header */}
                        <div className="relative p-6 border-b border-white/10">
                            <button
                                onClick={resetAndClose}
                                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-magma-red/20 flex items-center justify-center">
                                    <Ticket className="text-magma-red" size={24} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-cinematic font-bold text-white">Book Tickets</h3>
                                    <p className="text-white/40 text-sm">Avatar: Fire & Ash</p>
                                </div>
                            </div>

                            {/* Steps indicator */}
                            <div className="flex gap-2 mt-6">
                                {[1, 2, 3].map((s) => (
                                    <div key={s} className={`flex-1 h-1 rounded-full transition-colors ${step >= s ? 'bg-magma-red' : 'bg-white/10'}`} />
                                ))}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="p-6">
                            <AnimatePresence mode="wait">
                                {step === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                                            <Calendar size={16} className="text-magma-red" />
                                            Select Date
                                        </h4>
                                        <div className="grid grid-cols-4 gap-3 mb-6">
                                            {dates.map((d, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => setSelectedDate(i)}
                                                    className={`p-4 rounded-xl text-center transition-all ${selectedDate === i
                                                        ? 'bg-magma-red text-white'
                                                        : 'bg-white/5 text-white/60 hover:bg-white/10'
                                                        }`}
                                                >
                                                    <span className="text-xs opacity-60">{d.day}</span>
                                                    <span className="block text-2xl font-bold">{d.date}</span>
                                                    <span className="text-xs opacity-60">{d.month}</span>
                                                </button>
                                            ))}
                                        </div>

                                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                                            <Clock size={16} className="text-magma-red" />
                                            Select Time
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {times.map((t, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => setSelectedTime(i)}
                                                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${selectedTime === i
                                                        ? 'bg-magma-red text-white'
                                                        : 'bg-white/5 text-white/60 hover:bg-white/10'
                                                        }`}
                                                >
                                                    {t}
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                    >
                                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                                            <MapPin size={16} className="text-magma-red" />
                                            Number of Seats
                                        </h4>
                                        <div className="flex items-center gap-4 mb-8">
                                            <button
                                                onClick={() => setSelectedSeats(Math.max(1, selectedSeats - 1))}
                                                className="w-12 h-12 rounded-xl bg-white/5 text-white text-2xl hover:bg-white/10 transition-colors"
                                            >
                                                -
                                            </button>
                                            <span className="text-4xl font-bold text-white w-16 text-center">{selectedSeats}</span>
                                            <button
                                                onClick={() => setSelectedSeats(Math.min(10, selectedSeats + 1))}
                                                className="w-12 h-12 rounded-xl bg-white/5 text-white text-2xl hover:bg-white/10 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <div className="bg-white/5 rounded-xl p-4">
                                            <div className="flex justify-between text-white/60 text-sm mb-2">
                                                <span>Premium Tickets × {selectedSeats}</span>
                                                <span>${selectedSeats * 24.99}</span>
                                            </div>
                                            <div className="flex justify-between text-white/60 text-sm mb-2">
                                                <span>Booking Fee</span>
                                                <span>$2.99</span>
                                            </div>
                                            <div className="border-t border-white/10 pt-2 mt-2 flex justify-between text-white font-bold">
                                                <span>Total</span>
                                                <span className="text-magma-red">${(selectedSeats * 24.99 + 2.99).toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="text-center py-8"
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: "spring", delay: 0.2 }}
                                            className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6"
                                        >
                                            <Ticket className="text-green-400" size={40} />
                                        </motion.div>
                                        <h4 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h4>
                                        <p className="text-white/50 mb-6">Check your email for tickets</p>
                                        <p className="text-magma-red font-mono text-lg font-bold tracking-widest">
                                            #AVT-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Footer */}
                        {step < 3 && (
                            <div className="p-6 border-t border-white/10 flex gap-4">
                                {step > 1 && (
                                    <button
                                        onClick={() => setStep(step - 1)}
                                        className="px-6 py-3 rounded-xl bg-white/5 text-white font-bold hover:bg-white/10 transition-colors"
                                    >
                                        Back
                                    </button>
                                )}
                                <button
                                    onClick={() => setStep(step + 1)}
                                    disabled={step === 1 && (selectedDate === null || selectedTime === null)}
                                    className="flex-1 px-6 py-3 rounded-xl bg-magma-red text-white font-bold flex items-center justify-center gap-2 hover:bg-magma-red/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {step === 2 ? (
                                        <>
                                            <CreditCard size={18} />
                                            Confirm & Pay
                                        </>
                                    ) : (
                                        <>
                                            Continue
                                            <ChevronRight size={18} />
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
