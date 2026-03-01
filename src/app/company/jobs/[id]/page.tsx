"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { Calendar, Users, FileText, ArrowRight, Zap, Target, Search, ChevronRight, Save } from "lucide-react";
import data from "@/data.json";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

export default function JobTestSetup() {
    const params = useParams();
    const router = useRouter();
    const job = data.jobs.find(j => j.id === params.id) || data.jobs[0];
    const topCandidates = data.candidates.slice(0, 7);

    const [isTestEnabled, setIsTestEnabled] = useState(false);
    const [testTitle, setTestTitle] = useState("Architecture Laravel & Sécurité");
    const [description, setDescription] = useState("Évaluation des compétences avancées en Laravel, sécurité des API et accessibilité.");
    const [deadline, setDeadline] = useState("2024-03-05");
    const [selectionCount, setSelectionCount] = useState(5);
    const [isLaunchModalOpen, setIsLaunchModalOpen] = useState(false);

    const selectedCandidates = topCandidates.slice(0, selectionCount);

    return (
        <div className="space-y-10 pb-20">
            <WorkflowSteps currentStep={1} />

            <header className="flex justify-between items-start">
                <div>
                    <Link href="/company" className="text-accent-blue text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">
                        ← Retour au Dashboard
                    </Link>
                    <h1 className="text-4xl font-black gradient-text tracking-tighter uppercase mt-4"> Configuration du Test Technique </h1>
                    <p className="text-text-secondary mt-2 font-bold uppercase tracking-[0.2em] text-[10px]">
                        Poste : {job.title} • {job.company}
                    </p>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={() => setIsLaunchModalOpen(true)}
                        className="glass px-8 py-3 rounded-2xl bg-accent-blue text-white text-[12px] font-black uppercase tracking-widest hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all flex items-center gap-3 border border-white/20"
                    >
                        Lancer le Test <Zap className="w-5 h-5 fill-white" />
                    </button>
                    <button className="glass p-3 rounded-2xl border border-white/10 hover:bg-white/5 transition-all outline-none focus-visible:ring-4 focus-visible:ring-focus text-text-secondary" aria-label="Sauvegarder en brouillon">
                        <Save className="w-6 h-6" />
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Configuration Panel */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass p-10 rounded-[2.5rem] border border-white/5 space-y-10"
                >
                    <div className="flex items-center justify-between p-6 rounded-3xl bg-white/[0.02] border border-white/10">
                        <div className="space-y-1">
                            <h3 className="font-black uppercase tracking-widest text-[12px]">Activer le Test Technique</h3>
                            <p className="text-[10px] text-text-secondary font-bold uppercase tracking-[0.1em]">L'IA évaluera les dépôts GitHub soumis</p>
                        </div>
                        <button
                            onClick={() => setIsTestEnabled(!isTestEnabled)}
                            className={cn(
                                "w-16 h-8 rounded-full relative transition-all duration-500",
                                isTestEnabled ? "bg-accent-blue" : "bg-white/10"
                            )}
                        >
                            <motion.div
                                animate={{ x: isTestEnabled ? 32 : 4 }}
                                className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
                            />
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        {isTestEnabled && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                className="space-y-8"
                            >
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary ml-2">Titre du Test</label>
                                    <input
                                        type="text"
                                        value={testTitle}
                                        onChange={(e) => setTestTitle(e.target.value)}
                                        className="w-full bg-space-900 border border-white/5 p-6 rounded-3xl text-sm font-bold focus:border-accent-blue/50 outline-none transition-all focus:shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary ml-2">Description / Consignes</label>
                                    <textarea
                                        rows={4}
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        className="w-full bg-space-900 border border-white/5 p-6 rounded-3xl text-sm font-bold focus:border-accent-blue/50 outline-none transition-all resize-none"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary ml-2">Date Limite</label>
                                        <div className="relative">
                                            <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-accent-blue" />
                                            <input
                                                type="date"
                                                value={deadline}
                                                onChange={(e) => setDeadline(e.target.value)}
                                                className="w-full bg-space-900 border border-white/5 pl-14 pr-6 py-5 rounded-3xl text-sm font-bold focus:border-accent-blue/50 outline-none"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary ml-2">Candidats à sélectionner</label>
                                        <div className="flex items-center gap-4 bg-space-900 border border-white/5 p-2 rounded-3xl h-[62px]">
                                            <button
                                                onClick={() => setSelectionCount(Math.max(1, selectionCount - 1))}
                                                className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center font-black text-xl"
                                            >
                                                -
                                            </button>
                                            <div className="flex-1 text-center font-black text-xl text-accent-blue">
                                                {selectionCount}
                                            </div>
                                            <button
                                                onClick={() => setSelectionCount(Math.min(topCandidates.length, selectionCount + 1))}
                                                className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center font-black text-xl"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Preview Panel */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass p-10 rounded-[2.5rem] border border-white/5 flex flex-col"
                >
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-black tracking-tight uppercase">Aperçu Sélection</h3>
                            <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest mt-2">
                                Top {selectionCount} Candidats basés sur le matching initial
                            </p>
                        </div>
                        <div className="w-14 h-14 rounded-2xl bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center">
                            <Users className="w-7 h-7 text-accent-blue" />
                        </div>
                    </div>

                    <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        {selectedCandidates.map((candidate, i) => (
                            <motion.div
                                layout
                                key={candidate.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-accent-blue/30 shadow-[0_0_15px_rgba(59,130,246,0.1)] transition-all"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-space-900 border border-white/10 flex items-center justify-center text-[10px] font-black text-accent-blue">
                                        #{i + 1}
                                    </div>
                                    <div>
                                        <h4 className="font-black text-sm">{candidate.name}</h4>
                                        <div className="flex gap-2">
                                            {candidate.technos.slice(0, 2).map(t => (
                                                <span key={t} className="text-[8px] font-black text-text-secondary uppercase tracking-widest">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-accent-blue text-sm font-black">{candidate.score}%</div>
                                    <div className="text-[8px] text-text-secondary uppercase font-bold">Match Score</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                        <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                            <span className="text-text-secondary">Précision IA Estimée</span>
                            <span className="text-success">98.2%</span>
                        </div>
                        <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "98.2%" }}
                                className="h-full bg-success shadow-[0_0_10px_#10B981]"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Confirmation Modal */}
            <AnimatePresence>
                {isLaunchModalOpen && (
                    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsLaunchModalOpen(false)}
                            className="absolute inset-0 bg-space-900/90 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="bg-space-800 border border-white/10 p-10 rounded-[2.5rem] max-w-lg w-full relative z-10 shadow-[0_0_100px_rgba(0,0,0,0.5)]"
                        >
                            <div className="text-center space-y-4 mb-10">
                                <div className="w-20 h-20 bg-warning/10 rounded-full flex items-center justify-center mx-auto border border-warning/30">
                                    <Zap className="w-10 h-10 text-warning fill-warning" />
                                </div>
                                <h2 className="text-3xl font-black tracking-tight uppercase">Lancer l'évaluation ?</h2>
                                <p className="text-text-secondary text-sm font-bold leading-relaxed px-4">
                                    Vous êtes sur le point d'envoyer le test technique à **{selectionCount} candidats**. Cette action est irréversible.
                                </p>
                            </div>

                            <div className="space-y-4 mb-10">
                                <div className="flex justify-between items-center p-5 rounded-2xl bg-white/[0.02] border border-white/5">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary">Date Limite</span>
                                    <span className="text-sm font-black text-accent-blue">{deadline}</span>
                                </div>
                                <div className="flex justify-between items-center p-5 rounded-2xl bg-white/[0.02] border border-white/5 text-warning">
                                    <span className="text-[10px] font-black uppercase tracking-widest">Attention</span>
                                    <span className="text-[10px] font-black uppercase">Modification impossible après lancement</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    onClick={() => setIsLaunchModalOpen(false)}
                                    className="px-8 py-4 rounded-2xl border border-white/10 text-[12px] font-black uppercase tracking-widest hover:bg-white/5 transition-all outline-none focus-visible:ring-4 focus-visible:ring-focus"
                                >
                                    Annuler
                                </button>
                                <button
                                    onClick={() => router.push("/company/tests/monitor")}
                                    className="px-8 py-4 rounded-2xl bg-accent-blue text-white text-[12px] font-black uppercase tracking-widest hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all border border-white/20"
                                >
                                    Confirmer & Lancer
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
