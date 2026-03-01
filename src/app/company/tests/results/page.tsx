"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { Trophy, Award, TrendingUp, BarChart3, Users, ArrowRight, Star, CheckCircle2, XCircle, Search, ArrowLeftRight } from "lucide-react";
import data from "@/data.json";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";

export default function finalResults() {
    const router = useRouter();
    const candidates = data.candidates.slice(0, 5).map((c, i) => ({
        ...c,
        testScore: 98 - i * 4, // Mock test score
        totalScore: Math.round((c.score + (98 - i * 4)) / 2) // Mock combined score
    })).sort((a, b) => b.totalScore - a.totalScore);

    const [isWinnerModalOpen, setIsWinnerModalOpen] = useState(false);
    const [selectedWinner, setSelectedWinner] = useState<any>(null);
    const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

    const handleSelectWinner = (candidate: any) => {
        setSelectedWinner(candidate);
        setIsWinnerModalOpen(true);
    };

    const confirmWinner = () => {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#3B82F6', '#8B5CF6', '#10B981']
        });
        setIsWinnerModalOpen(false);
        // In a real app, we would update the state/backend here
    };

    return (
        <div className="space-y-10 pb-20">
            <WorkflowSteps currentStep={5} />

            <header className="flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-black gradient-text tracking-tighter uppercase">Classement Final IA</h1>
                    <p className="text-text-secondary mt-2 font-bold uppercase tracking-[0.2em] text-[10px]">
                        Basé sur le Matching Initial + Résultats du Test Technique
                    </p>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={() => setIsCompareModalOpen(true)}
                        className="glass px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-white/10 hover:bg-white/5 transition-all outline-none focus-visible:ring-4 focus-visible:ring-focus flex items-center gap-3"
                    >
                        Comparer les Profils <BarChart3 className="w-5 h-5 text-accent-purple" />
                    </button>
                    <button className="glass px-8 py-3 rounded-2xl bg-accent-blue text-white text-[10px] font-black uppercase tracking-widest hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all flex items-center gap-3 border border-white/20">
                        Exporter le Rapport PDF <Star className="w-5 h-5 fill-white" />
                    </button>
                </div>
            </header>

            {/* Results Grid */}
            <div className="space-y-6">
                {candidates.map((candidate, i) => (
                    <motion.div
                        key={candidate.id}
                        initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={cn(
                            "glass p-8 rounded-[2.5rem] border transition-all group relative overflow-hidden",
                            i === 0
                                ? "border-accent-blue/50 shadow-[0_0_50px_rgba(59,130,246,0.15)] bg-gradient-to-r from-accent-blue/[0.05] to-transparent"
                                : "border-white/5 hover:border-white/10"
                        )}
                    >
                        {/* Winner Badge and Effects */}
                        {i === 0 && (
                            <>
                                <div className="absolute top-0 right-0 p-8">
                                    <div className="w-16 h-16 bg-accent-blue/20 rounded-full flex items-center justify-center border border-accent-blue/30 animate-pulse">
                                        <Trophy className="w-8 h-8 text-accent-blue fill-accent-blue" />
                                    </div>
                                </div>
                                <div className="absolute -left-20 -top-20 w-64 h-64 bg-accent-blue/10 rounded-full blur-[100px] pointer-events-none" />
                            </>
                        )}

                        <div className="flex flex-col md:flex-row items-center gap-10 relative z-10">
                            {/* Rank and Avatar */}
                            <div className="flex items-center gap-6">
                                <div className={cn(
                                    "text-6xl font-black italic tracking-tighter opacity-10 group-hover:opacity-20 transition-opacity",
                                    i === 0 ? "text-accent-blue opacity-30" : "text-white"
                                )}>
                                    0{i + 1}
                                </div>
                                <div className="w-24 h-24 rounded-3xl bg-space-900 border border-white/10 flex items-center justify-center p-1 shadow-inner">
                                    <div className="w-full h-full rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 flex items-center justify-center font-black text-2xl text-white">
                                        {candidate.name.split(' ').map(n => n[0]).join('')}
                                    </div>
                                </div>
                            </div>

                            {/* Candidate Details */}
                            <div className="flex-1 space-y-4 text-center md:text-left">
                                <div>
                                    <h2 className="text-3xl font-black tracking-tight">{candidate.name}</h2>
                                    <div className="flex flex-wrap gap-2 mt-2 justify-center md:justify-start">
                                        {candidate.technos.map(t => (
                                            <span key={t} className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-widest text-text-secondary">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-6 justify-center md:justify-start">
                                    <div className="space-y-1">
                                        <div className="text-[9px] font-black uppercase tracking-[0.2em] text-text-secondary">Match Score</div>
                                        <div className="text-lg font-black text-accent-purple">{candidate.score}%</div>
                                    </div>
                                    <div className="w-px h-10 bg-white/5 hidden md:block" />
                                    <div className="space-y-1">
                                        <div className="text-[9px] font-black uppercase tracking-[0.2em] text-text-secondary">Test Score</div>
                                        <div className="text-lg font-black text-success">{candidate.testScore}%</div>
                                    </div>
                                    <div className="w-px h-10 bg-white/5 hidden md:block" />
                                    <div className="space-y-1">
                                        <div className="text-[9px] font-black uppercase tracking-[0.2em] text-accent-blue">Score Combiné</div>
                                        <div className="text-2xl font-black gradient-text">{candidate.totalScore}%</div>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-4">
                                <button
                                    onClick={() => router.push(`/company/tests/reports/${candidate.id}`)}
                                    className="glass px-6 py-4 rounded-2xl border border-white/10 hover:border-accent-blue/30 hover:bg-accent-blue/5 text-[10px] font-black uppercase tracking-widest transition-all"
                                >
                                    Détails Rapport
                                </button>
                                <button
                                    onClick={() => handleSelectWinner(candidate)}
                                    className={cn(
                                        "px-8 py-4 rounded-3xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/20",
                                        i === 0
                                            ? "bg-accent-blue text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                                            : "glass text-text-secondary hover:bg-white/5"
                                    )}
                                >
                                    SÉLECTIONNER VAINQUEUR
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Winner Confirmation Modal */}
            <AnimatePresence>
                {isWinnerModalOpen && selectedWinner && (
                    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsWinnerModalOpen(false)}
                            className="absolute inset-0 bg-space-900/90 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-space-800 border border-white/10 p-10 rounded-[3rem] max-w-lg w-full relative z-10 text-center"
                        >
                            <Trophy className="w-20 h-20 text-accent-blue mx-auto mb-6 fill-accent-blue/10" />
                            <h2 className="text-3xl font-black tracking-tight uppercase mb-4">Confirmer le Lauréat ?</h2>
                            <p className="text-text-secondary text-sm font-bold px-4 mb-10 leading-relaxed">
                                Vous avez sélectionné <span className="text-white">**{selectedWinner.name}**</span> comme gagnant du processus de recrutement. L'IA va générer l'offre d'emploi finale.
                            </p>

                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => setIsWinnerModalOpen(false)}
                                    className="px-8 py-4 rounded-2xl border border-white/10 text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all"
                                >
                                    Annuler
                                </button>
                                <button
                                    onClick={confirmWinner}
                                    className="px-8 py-4 rounded-2xl bg-accent-blue text-white text-[10px] font-black uppercase tracking-widest hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all border border-white/20"
                                >
                                    CONFIRMER
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Compare Modal (Skeleton/Draft) */}
            <AnimatePresence>
                {isCompareModalOpen && (
                    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCompareModalOpen(false)}
                            className="absolute inset-0 bg-space-900/95 backdrop-blur-xl"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-space-800 border border-white/10 p-12 rounded-[3rem] max-w-6xl w-full relative z-10"
                        >
                            <div className="flex justify-between items-center mb-12">
                                <h2 className="text-3xl font-black tracking-tighter uppercase">Comparaison Side-by-Side</h2>
                                <button onClick={() => setIsCompareModalOpen(false)} className="p-3 rounded-full hover:bg-white/5">
                                    <XCircle className="w-8 h-8 text-text-secondary" />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                {candidates.slice(0, 2).map((candidate, i) => (
                                    <div key={candidate.id} className="space-y-8 glass p-8 rounded-3xl border border-white/5">
                                        <div className="flex items-center gap-6">
                                            <div className="w-16 h-16 rounded-2xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center font-black text-xl text-accent-blue">
                                                {candidate.name[0]}
                                            </div>
                                            <div>
                                                <h4 className="text-xl font-black">{candidate.name}</h4>
                                                <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest">Score IA: {candidate.totalScore}%</p>
                                            </div>
                                        </div>

                                        <div className="space-y-6">
                                            {Object.entries(candidate.metrics).map(([key, value]) => (
                                                <div key={key} className="space-y-2">
                                                    <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-text-secondary">
                                                        <span>{key}</span>
                                                        <span>{value}%</span>
                                                    </div>
                                                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: `${value}%` }}
                                                            className={cn(
                                                                "h-full rounded-full",
                                                                value >= 80 ? "bg-success" : value >= 60 ? "bg-warning" : "bg-error"
                                                            )}
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
