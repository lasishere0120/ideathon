"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import {
    Shield, Cpu, Accessibility, FileCode, Zap, Layout,
    ChevronDown, AlertTriangle, CheckCircle2, Lightbulb,
    FileJson, Github, ExternalLink, Code2, Copy, Search, Loader2, Sparkles, Trophy
} from "lucide-react";
import data from "@/data.json";
import { cn } from "@/lib/utils";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

const metricsConfig = [
    { key: "security", label: "Sécurité", icon: Shield, description: "Protection contre les failles OWASP, injections SQL, et XSS." },
    { key: "scalability", label: "Scalabilité", icon: Cpu, description: "Architecture des données et gestion de la charge." },
    { key: "performance", label: "Performance", icon: Zap, description: "Optimisation du temps de réponse et du bundle." },
    { key: "quality", label: "Qualité de Code", icon: FileCode, description: "Respect des patterns PSR, SOLID et lisibilité." },
    { key: "wcag", label: "Accessibilité WCAG", icon: Accessibility, description: "Conformité aux standards A/AA pour l'inclusion." },
    { key: "technical", label: "Expertise UI/UX", icon: Layout, description: "Fidélité au design et fluidité des interactions." },
];

export default function DetailedReport() {
    const params = useParams();
    const router = useRouter();
    const candidate = data.candidates.find(c => c.id === params.id) || data.candidates[0];

    const [expandedSection, setExpandedSection] = useState<string | null>("security");

    const getScoreColor = (score: number) => {
        if (score >= 80) return "text-success";
        if (score >= 60) return "text-warning";
        return "text-error";
    };

    const getScoreBg = (score: number) => {
        if (score >= 80) return "bg-success";
        if (score >= 60) return "bg-warning";
        return "bg-error";
    };

    return (
        <div className="space-y-10 pb-20">
            <header className="flex justify-between items-start">
                <div>
                    <Link href="/company/tests/results" className="text-accent-blue text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">
                        ← Retour aux Résultats
                    </Link>
                    <div className="flex items-center gap-6 mt-6">
                        <div className="w-20 h-20 rounded-3xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center font-black text-3xl text-accent-blue">
                            {candidate.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                            <h1 className="text-4xl font-black tracking-tighter uppercase">{candidate.name}</h1>
                            <div className="flex gap-3 mt-2">
                                <span className="px-3 py-1 bg-white/5 rounded-lg text-[9px] font-black uppercase tracking-widest text-text-secondary border border-white/5">Candidat ID: {candidate.id}</span>
                                <span className="px-3 py-1 bg-accent-purple/10 rounded-lg text-[9px] font-black uppercase tracking-widest text-accent-purple border border-accent-purple/20">Analyse IA Terminée</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex gap-4">
                    <button className="glass p-3 rounded-2xl border border-white/10 hover:bg-white/5 transition-all text-text-secondary">
                        <Github className="w-6 h-6" />
                    </button>
                    <button className="glass px-8 py-3 rounded-2xl bg-white/5 text-white text-[10px] font-black uppercase tracking-widest border border-white/10 hover:bg-white/10 transition-all">
                        Partager le Rapport
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Left: Summary & Score Breakdown */}
                <div className="lg:col-span-5 space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass p-8 rounded-[2.5rem] border border-white/5"
                    >
                        <h3 className="text-xl font-black uppercase tracking-tight mb-8">Score Global IA</h3>
                        <div className="flex items-center justify-center py-6">
                            <div className="relative w-48 h-48">
                                <svg className="w-full h-full -rotate-90">
                                    <circle cx="96" cy="96" r="88" fill="none" stroke="currentColor" strokeWidth="8" className="text-white/5" />
                                    <motion.circle
                                        cx="96" cy="96" r="88" fill="none" stroke="var(--accent-blue)" strokeWidth="12"
                                        strokeDasharray="553" initial={{ strokeDashoffset: 553 }} animate={{ strokeDashoffset: 553 - (553 * candidate.score) / 100 }}
                                        transition={{ duration: 1.5, ease: "easeOut" }} strokeLinecap="round" className="drop-shadow-[0_0_15px_#3B82F6]"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-4xl font-black italic">{candidate.score}%</span>
                                    <span className="text-[9px] font-black uppercase tracking-widest text-text-secondary">Indice de Confiance</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="space-y-4">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-text-secondary ml-4 mb-4">Détail des Métriques</h3>
                        {metricsConfig.map((metric, i) => {
                            const score = (candidate.metrics as any)[metric.key] || 0;
                            return (
                                <motion.div
                                    key={metric.key}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="glass p-5 rounded-2xl border border-white/5 group hover:border-white/10 transition-all"
                                >
                                    <div className="flex justify-between items-center mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-white/5 text-text-secondary group-hover:text-accent-blue group-hover:bg-accent-blue/10 transition-all">
                                                <metric.icon className="w-4 h-4" />
                                            </div>
                                            <span className="text-[10px] font-black uppercase tracking-widest">{metric.label}</span>
                                        </div>
                                        <span className={cn("text-sm font-black italic", getScoreColor(score))}>{score}%</span>
                                    </div>
                                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${score}%` }}
                                            className={cn("h-full rounded-full transition-all", getScoreBg(score))}
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Right: Detailed Analysis & Code Snippets */}
                <div className="lg:col-span-7 space-y-8">
                    {/* Insights Accordions */}
                    <div className="space-y-4">
                        {[
                            { id: "security", label: "Failles de Sécurité Détectées", color: "text-error", bg: "bg-error/10", icon: AlertTriangle, content: "L'IA a détecté une vulnérabilité potentielle de type Mass Assignment dans le contrôleur 'RegistrationController'. L'utilisation de Request::all() sans guards permettrait de modifier le champ 'is_admin' via l'API." },
                            { id: "wcag", label: "Améliorations Accessibilité", color: "text-accent-blue", bg: "bg-accent-blue/10", icon: Accessibility, content: "Le contraste de couleur entre le texte secondaire (#94A3B8) et le fond n'atteint pas le ratio 4.5:1 sur les petites polices. Recommandation : Utiliser #CBD5E1." },
                            { id: "performance", label: "Optimisations Performance", color: "text-warning", bg: "bg-warning/10", icon: Lightbulb, content: "Plusieurs requêtes Eloquent dans la vue dashboard.blade.php génèrent des problèmes N+1. L'IA suggère d'utiliser with(['comments', 'user']) lors du chargement des posts." },
                        ].map((section) => (
                            <motion.div
                                key={section.id}
                                className="glass rounded-3xl border border-white/5 overflow-hidden"
                            >
                                <button
                                    onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                                    className="w-full p-6 flex items-center justify-between text-left hover:bg-white/[0.02] transition-all"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={cn("p-2 rounded-xl border border-white/10", section.bg, section.color)}>
                                            <section.icon className="w-5 h-5" />
                                        </div>
                                        <span className="text-sm font-black uppercase tracking-widest">{section.label}</span>
                                    </div>
                                    <ChevronDown className={cn("w-5 h-5 transition-transform duration-300 text-text-secondary", expandedSection === section.id && "rotate-180")} />
                                </button>
                                <AnimatePresence>
                                    {expandedSection === section.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="px-6 pb-6"
                                        >
                                            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 text-sm text-text-secondary leading-relaxed font-bold">
                                                {section.content}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>

                    {/* AI Code Annotation Demo */}
                    <div className="glass rounded-[2rem] border border-white/5 overflow-hidden">
                        <div className="bg-white/[0.03] p-5 border-b border-white/5 flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <Code2 className="w-5 h-5 text-accent-blue" />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">RegistrationController.php • Annotation IA</span>
                            </div>
                            <button className="text-text-secondary hover:text-white transition-all"><Copy className="w-4 h-4" /></button>
                        </div>
                        <div className="p-0 bg-[#0B0E14] font-mono text-xs overflow-x-auto">
                            <pre className="p-8 leading-relaxed">
                                <code className="text-gray-400">
                                    {`12 |   public function store(Request $request) {
13 |       // `}<span className="text-error bg-error/10 border-b border-error">Critical: Mass Assignment Vulnerability</span>{`
14 |       User::create($request->all());
15 |
16 |       return redirect()->route('dashboard');
17 |   }`}
                                </code>
                            </pre>
                        </div>
                        <div className="bg-accent-blue/5 p-6 border-t border-accent-blue/10 flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-accent-blue/20 flex items-center justify-center border border-accent-blue/30 shrink-0">
                                <Sparkles className="w-6 h-6 text-accent-blue" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black text-accent-blue uppercase tracking-widest">Correction Suggérée par IA</p>
                                <p className="text-[11px] text-text-secondary font-bold leading-relaxed">
                                    {"Utilisez $request->only([...]) ou créez une FormRequest dédiée pour valider explicitement les champs autorisés. Évitez $request->all() pour les modèles sensibles."}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
