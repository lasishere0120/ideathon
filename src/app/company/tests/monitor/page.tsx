"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { Clock, CheckCircle2, AlertCircle, Play, ArrowRight, Activity, Filter, RefreshCcw } from "lucide-react";
import data from "@/data.json";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

const statusConfig = {
    "Submitted": { color: "text-success", bg: "bg-success/10", border: "border-success/20", label: "Soumis", icon: CheckCircle2 },
    "In Progress": { color: "text-warning", bg: "bg-warning/10", border: "border-warning/20", label: "En Cours", icon: Activity },
    "Not Started": { color: "text-text-secondary", bg: "bg-white/5", border: "border-white/10", label: "Non Commencé", icon: Clock },
};

export default function TestMonitoring() {
    const router = useRouter();
    const [candidates, setCandidates] = useState(data.candidates.slice(0, 7));
    const stats = data.stats;

    // Simulate status changes for demo purposes
    useEffect(() => {
        const timer = setTimeout(() => {
            setCandidates(prev => prev.map(c =>
                c.id === "student-3" ? { ...c, status: "In Progress" as any } : c
            ));
        }, 5000);
        return () => clearTimeout(timer);
    }, []);

    const submittedCount = candidates.filter(c => c.status === "Submitted").length;
    const progress = (submittedCount / candidates.length) * 100;

    return (
        <div className="space-y-10 pb-20">
            <WorkflowSteps currentStep={3} />

            <header className="flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-black gradient-text tracking-tighter uppercase">Suivi des Soumissions</h1>
                    <p className="text-text-secondary mt-2 font-bold uppercase tracking-[0.2em] text-[10px]">
                        Test : {data.currentTest.title} • En temps réel
                    </p>
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={() => router.push("/company/tests/evaluate")}
                        disabled={submittedCount === 0}
                        className={cn(
                            "glass px-8 py-3 rounded-2xl text-[12px] font-black uppercase tracking-widest transition-all flex items-center gap-3 border border-white/20",
                            submittedCount > 0 ? "bg-accent-blue text-white hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]" : "opacity-50 cursor-not-allowed bg-white/5 text-text-secondary"
                        )}
                    >
                        Lancer l'Analyse IA <Play className="w-5 h-5 fill-white" />
                    </button>
                    <button className="glass p-3 rounded-2xl border border-white/10 hover:bg-white/5 transition-all text-accent-blue" aria-label="Actualiser">
                        <RefreshCcw className="w-6 h-6" />
                    </button>
                </div>
            </header>

            {/* Monitoring Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass p-8 rounded-[2rem] border border-white/5 relative overflow-hidden group"
                >
                    <div className="flex justify-between items-center mb-6">
                        <div className="p-3 rounded-xl bg-accent-blue/10 border border-accent-blue/20">
                            <CheckCircle2 className="w-6 h-6 text-accent-blue" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary">Progression Globale</span>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-end">
                            <h3 className="text-4xl font-black tracking-tighter">{submittedCount} / {candidates.length}</h3>
                            <span className="text-accent-blue font-black">{Math.round(progress)}%</span>
                        </div>
                        <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                className="h-full bg-accent-blue shadow-[0_0_15px_#3B82F6]"
                            />
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass p-8 rounded-[2rem] border border-white/5"
                >
                    <div className="flex justify-between items-center mb-6">
                        <div className="p-3 rounded-xl bg-warning/10 border border-warning/20">
                            <Clock className="w-6 h-6 text-warning" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary">Temps Restant Moyen</span>
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-4xl font-black tracking-tighter text-warning">14h 25m</h3>
                        <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest">Avant la date limite</p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="glass p-8 rounded-[2rem] border border-white/5"
                >
                    <div className="flex justify-between items-center mb-6">
                        <div className="p-3 rounded-xl bg-accent-purple/10 border border-accent-purple/20">
                            <AlertCircle className="w-6 h-6 text-accent-purple" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary">Alertes Inactivité</span>
                    </div>
                    <div className="space-y-2">
                        <h3 className="text-4xl font-black tracking-tighter text-accent-purple">02</h3>
                        <p className="text-[10px] text-text-secondary font-bold uppercase tracking-widest">Relances automatiques prêtes</p>
                    </div>
                </motion.div>
            </div>

            {/* Submissions Table */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="glass p-8 rounded-[2.5rem] border border-white/5"
            >
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-black uppercase tracking-tight">Status des Candidats</h2>
                    <div className="flex gap-2">
                        <button className="glass px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10 hover:bg-white/5 transition-all text-text-secondary">
                            Filtrer <Filter className="w-3.5 h-3.5 inline ml-2" />
                        </button>
                    </div>
                </div>

                <div className="w-full overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-white/5">
                                <th className="text-left py-4 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Candidat</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Status</th>
                                <th className="text-left py-4 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Soumission</th>
                                <th className="text-center py-4 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Temps Restant</th>
                                <th className="text-right py-4 px-4 text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.02]">
                            {candidates.map((candidate, i) => {
                                const status = statusConfig[candidate.status as keyof typeof statusConfig] || statusConfig["Not Started"];
                                return (
                                    <motion.tr
                                        layout
                                        key={candidate.id}
                                        className="group hover:bg-white/[0.02] transition-colors"
                                    >
                                        <td className="py-6 px-4">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-space-900 border border-white/10 flex items-center justify-center font-black text-accent-blue text-xs shadow-inner">
                                                    {candidate.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <div className="font-black text-sm tracking-tight">{candidate.name}</div>
                                                    <div className="text-[9px] text-text-secondary font-bold uppercase mt-1 tracking-widest">Ref: {candidate.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-6 px-4">
                                            <div className={cn(
                                                "inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-widest",
                                                status.bg, status.color, status.border
                                            )}>
                                                <status.icon className="w-3.5 h-3.5" />
                                                {status.label}
                                            </div>
                                        </td>
                                        <td className="py-6 px-4">
                                            <div className="text-xs font-bold text-text-secondary">
                                                {candidate.submissionDate ? new Date(candidate.submissionDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : "---"}
                                            </div>
                                        </td>
                                        <td className="py-6 px-4 text-center">
                                            <div className={cn(
                                                "text-xs font-black tracking-tighter tabular-nums",
                                                candidate.status === "Submitted" ? "text-success opacity-50" : "text-white"
                                            )}>
                                                {candidate.timeRemaining}
                                            </div>
                                        </td>
                                        <td className="py-6 px-4 text-right">
                                            <button className="glass p-2.5 rounded-xl border border-white/10 hover:border-accent-blue/50 hover:bg-accent-blue/10 transition-all text-text-secondary hover:text-accent-blue" aria-label="Voir les détails">
                                                <ArrowRight className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </motion.tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
}
