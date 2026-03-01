"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, MessageSquare, ShieldCheck, Trophy, Send, CheckCircle2, Users, FileText } from "lucide-react";
import data from "@/data.json";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

import { WorkflowSteps } from "@/components/WorkflowSteps";

export default function CandidatesPage() {
    const { candidates } = data;
    const [loading, setLoading] = useState(true);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const toggleSelection = (id: string) => {
        setSelectedIds(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    if (loading) {
        // ... (loading state remains similar but centered)
        return (
            <div className="space-y-10" aria-busy="true" aria-live="polite">
                <div className="max-w-4xl mx-auto opacity-40 grayscale">
                    <WorkflowSteps currentStep={1} />
                </div>
                <header className="space-y-2">
                    <div className="h-10 w-64 bg-slate-200 rounded-lg animate-pulse" />
                    <div className="h-4 w-96 bg-slate-100 rounded-lg animate-pulse" />
                </header>

                <div className="space-y-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white p-8 rounded-2xl h-40 flex items-center justify-between border border-slate-200">
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-xl bg-slate-100 animate-pulse" />
                                <div className="space-y-3">
                                    <div className="h-5 w-48 bg-slate-200 rounded animate-pulse" />
                                    <div className="h-4 w-32 bg-slate-100 rounded animate-pulse" />
                                </div>
                            </div>
                            <div className="w-32 h-10 bg-slate-100 rounded-lg animate-pulse" />
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12 pb-32"
            role="main"
        >
            <div className="max-w-4xl mx-auto">
                <WorkflowSteps currentStep={1} />
            </div>

            <header className="flex justify-between items-end border-b border-slate-100 pb-8">
                <div className="space-y-1">
                    <motion.h1
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-4xl font-bold tracking-tight text-slate-900"
                    >
                        Le "Match" IA
                    </motion.h1>
                    <p className="text-slate-500 font-medium">Candidats triés par pertinence pour l'offre <span className="text-blue-600 font-bold">Développeur Laravel</span>.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="bg-white px-4 py-2 rounded-lg text-xs font-bold text-slate-600 border border-slate-200 shadow-sm">
                        {candidates.length} Profils Analysés
                    </div>
                </div>
            </header>

            <div className="space-y-6">
                {candidates.map((candidate, index) => {
                    const isSelected = selectedIds.includes(candidate.id);
                    const isRecommended = index < 3;

                    return (
                        <motion.div
                            key={candidate.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => toggleSelection(candidate.id)}
                            className={cn(
                                "bg-white p-8 rounded-2xl border transition-all cursor-pointer relative group",
                                isSelected
                                    ? "border-blue-500 ring-1 ring-blue-500 shadow-blue-50/50 shadow-lg"
                                    : "border-slate-200 shadow-sm hover:border-slate-300",
                                isRecommended && !isSelected && "bg-blue-50/20 border-blue-100"
                            )}
                        >
                            <div className="absolute top-4 left-4">
                                <div className={cn(
                                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
                                    isSelected
                                        ? "bg-blue-600 border-blue-600"
                                        : "bg-white border-slate-200 group-hover:border-blue-300"
                                )}>
                                    {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
                                </div>
                            </div>

                            {isRecommended && (
                                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-600 rounded-full border border-amber-100">
                                    <Sparkles className="w-3 h-3" />
                                    <span className="text-[10px] font-bold uppercase tracking-wider">Recommandé</span>
                                </div>
                            )}

                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-center pl-4 mt-2">
                                <div className="flex items-center gap-6">
                                    <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center text-2xl font-bold text-slate-700 shadow-inner">
                                        {candidate.name.charAt(0)}
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="font-bold text-xl text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">{candidate.name}</h3>
                                        <div className="flex flex-wrap gap-1.5 mt-2">
                                            {candidate.technos.slice(0, 3).map(t => (
                                                <span key={t} className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="text-center">
                                    <div className="text-4xl font-black tracking-tighter text-blue-600">{candidate.score}%</div>
                                    <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1">{candidate.match}</p>
                                </div>

                                <div className="space-y-5">
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                            <span>Score Technique</span>
                                            <span className="text-emerald-600">{candidate.metrics.technical}%</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${candidate.metrics.technical}%` }}
                                                className="h-full bg-emerald-500"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                            <span>Potentiel IA</span>
                                            <span className="text-blue-600">{candidate.metrics.security}%</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${candidate.metrics.security}%` }}
                                                className="h-full bg-blue-500"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3" onClick={e => e.stopPropagation()}>
                                    <button className="p-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition-all border border-slate-200 text-slate-600" aria-label={`Message ${candidate.name}`}>
                                        <MessageSquare className="w-5 h-5" />
                                    </button>
                                    <button className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-black text-white transition-all font-bold text-xs uppercase tracking-widest shadow-sm">
                                        Profil <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Floating Action Bar */}
            <AnimatePresence>
                {selectedIds.length > 0 && (
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 100, opacity: 0 }}
                        className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl z-50"
                    >
                        <div className="bg-white/80 backdrop-blur-xl p-4 rounded-2xl border border-blue-200 shadow-2xl flex items-center justify-between gap-6 ring-1 ring-blue-100">
                            <div className="flex items-center gap-4 pl-4">
                                <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div className="space-y-0.5">
                                    <p className="font-bold text-slate-900 text-sm">
                                        {selectedIds.length} candidat{selectedIds.length > 1 ? 's' : ''} sélectionné{selectedIds.length > 1 ? 's' : ''}
                                    </p>
                                    <p className="text-[11px] text-slate-500 font-medium">Prêts pour l'étape de qualification technique</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 pr-2">
                                <button
                                    onClick={() => setSelectedIds([])}
                                    className="px-6 py-3 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors uppercase tracking-widest"
                                >
                                    Annuler
                                </button>
                                <button className="flex items-center gap-3 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm tracking-tight transition-all shadow-lg shadow-blue-200 group">
                                    Lancer le Test Technique
                                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex justify-center pt-10">
                <button className="bg-white px-10 py-4 rounded-xl text-slate-600 hover:bg-slate-50 transition-all text-xs font-bold uppercase tracking-widest border border-slate-200 shadow-sm">
                    Charger plus de candidats
                </button>
            </div>
        </motion.div>
    );
}
