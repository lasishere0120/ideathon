"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface PortalTransitionProps {
    isTransitioning: boolean;
    onComplete: () => void;
}

export function PortalTransition({ isTransitioning, onComplete }: PortalTransitionProps) {
    // Generate particles only once when transitioning starts
    const [particles, setParticles] = useState<{ id: number, x: number, y: number }[]>([]);

    useEffect(() => {
        if (isTransitioning) {
            const newParticles = [...Array(30)].map((_, i) => ({
                id: i,
                x: (Math.random() - 0.5) * window.innerWidth,
                y: (Math.random() - 0.5) * window.innerHeight,
            }));
            setParticles(newParticles);

            const timer = setTimeout(() => onComplete(), 1800);
            return () => clearTimeout(timer);
        } else {
            setParticles([]);
        }
    }, [isTransitioning, onComplete]);

    return (
        <AnimatePresence>
            {isTransitioning && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[1000] bg-white flex items-center justify-center overflow-hidden"
                >
                    {/* Light Pulse Glow */}
                    <motion.div
                        animate={{
                            scale: [1, 1.5, 0.8, 12],
                            opacity: [0.3, 0.5, 0.1, 0]
                        }}
                        transition={{ duration: 1.8, ease: "circIn" }}
                        className="absolute w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px]"
                    />

                    {/* Clean Portal Core */}
                    <motion.div
                        initial={{ scale: 0, rotate: 0 }}
                        animate={{
                            scale: [0, 1.2, 0.95, 0],
                            rotate: 720,
                        }}
                        transition={{ duration: 1.8, ease: "easeInOut" }}
                        className="w-32 h-32 bg-blue-600 rounded-full blur-xl shadow-[0_0_100px_rgba(37,99,235,0.4)] relative z-20"
                    >
                        <div className="absolute inset-0 bg-white rounded-full scale-90" />
                        <div className="absolute inset-0 bg-blue-50 rounded-full scale-75" />
                    </motion.div>

                    {/* Sucked-in Light Particles */}
                    {particles.map((p) => (
                        <motion.div
                            key={p.id}
                            initial={{ x: p.x, y: p.y, opacity: 0, scale: 0.5 }}
                            animate={{
                                x: 0,
                                y: 0,
                                opacity: [0, 1, 0],
                                scale: [0.5, 1, 0]
                            }}
                            transition={{ duration: 1.2, delay: Math.random() * 0.4, ease: "circIn" }}
                            className="absolute w-1 h-1 bg-blue-500 rounded-full shadow-[0_0_5px_rgba(37,99,235,0.5)]"
                        />
                    ))}

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: [0, 1, 0], y: [30, 0, -30] }}
                        transition={{ duration: 1.8, ease: "easeInOut" }}
                        className="absolute bottom-32 text-center space-y-3"
                    >
                        <h2 className="text-2xl font-bold text-slate-900 tracking-[0.4em] uppercase">
                            Transition
                        </h2>
                        <p className="text-[10px] text-blue-600 font-bold uppercase tracking-[0.2em] animate-pulse">
                            Redirection vers l'Espace Candidat
                        </p>
                    </motion.div>

                    {/* Subtle flash at end */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0, 0.8, 0] }}
                        transition={{ duration: 1.8, times: [0, 0.85, 0.95, 1] }}
                        className="absolute inset-0 bg-blue-500/20 z-[1100]"
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
