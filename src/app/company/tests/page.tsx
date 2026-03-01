"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, HardDrive, Eye, AlertTriangle, CheckCircle2, Trophy, ArrowRight, Sparkles, Terminal, Code2 } from "lucide-react";
import data from "@/data.json";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function TestsPage() {
    const winner = data.candidates[0];
    const [selectedMetric, setSelectedMetric] = useState<{
        name: string,
        score: number,
        snippet: string,
        comment: string,
        annotations?: string[]
    } | null>(null);

    const metricsData = {
        technical: {
            snippet: "function heavyTask() {\n  // Optimisation de boucle O(n)\n  const result = data.map(x => x * 2);\n  return result;\n}",
            comment: "Algorithme optimisé : Complexité temporelle minimale.",
            annotations: ["0(n) Linear Complexity", "Memory-safe Map Operation"]
        },
        security: {
            snippet: "const query = 'SELECT * FROM users WHERE id = ?';\n// Utilisation de requêtes préparées\ndb.execute(query, [userId]);",
            comment: "Niveau de sécurité : Bancaire.",
            annotations: ["SQL Injection Guard", "Parametrized Execution"]
        },
        wcag: {
            snippet: "<button aria-label='Fermer' role='button'>\n  <span aria-hidden='true'>&times;</span>\n</button>",
            comment: "Accessibilité : Conformité Niveau AAA.",
            annotations: ["ARIA-Label usage", "Screen Reader optimized"]
        }
    };

    const orbitSkills = [
        { name: "Laravel", icon: ShieldCheck, color: "text-accent-blue", angle: 0 },
        { name: "Security", icon: HardDrive, color: "text-accent-purple", angle: 120 },
        { name: "WCAG", icon: Eye, color: "text-success", angle: 240 },
    ];

    return (
        <div className="space-y-12 relative" role="main">
            {/* Modal X-Ray - Expert UI */}
            <AnimatePresence>
                {selectedMetric && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-space-900/90 backdrop-blur-md"
                        onClick={() => setSelectedMetric(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            className="glass max-w-3xl w-full p-10 rounded-[3rem] border-white/10 relative overflow-hidden"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="flex justify-between items-start mb-8 relative z-10">
                                <div>
                                    <h3 className="text-3xl font-black flex items-center gap-4 tracking-tighter uppercase mb-2">
                                        <Terminal className="w-8 h-8 text-accent-blue" />
                                        Code X-Ray • {selectedMetric.name}
                                    </h3>
                                    <div className="flex items-center gap-3">
                                        <div className="px-3 py-1 bg-accent-blue/20 text-accent-blue text-[10px] font-black rounded-lg border border-accent-blue/30 uppercase tracking-widest">
                                            Score: {selectedMetric.score}%
                                        </div>
                                        <p className="text-text-secondary text-[11px] font-bold uppercase tracking-widest">{selectedMetric.comment}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelectedMetric(null)}
                                    className="glass p-3 rounded-2xl hover:bg-white/5 transition-all outline-none focus-visible:ring-4 focus-visible:ring-focus"
                                    aria-label="Fermer"
                                >
                                    <AlertTriangle className="w-6 h-6 text-text-secondary" />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
                                <div className="lg:col-span-3 bg-space-900/50 p-8 rounded-[2rem] border border-white/5 font-mono text-[11px] leading-relaxed shadow-inner overflow-hidden relative group">
                                    <div className="absolute top-4 right-4 text-[8px] font-black uppercase text-accent-blue opacity-50">Source IA Decrypt</div>
                                    <pre className="text-text-primary whitespace-pre-wrap">
                                        {selectedMetric.snippet.split('\n').map((line, i) => (
                                            <div key={i} className="flex gap-4">
                                                <span className="text-white/10 w-4 text-right select-none">{i + 1}</span>
                                                <span className={line.includes('//') ? 'text-success/50 italic' : ''}>{line}</span>
                                            </div>
                                        ))}
                                    </pre>
                                </div>
                                <div className="space-y-4">
                                    <div className="text-[10px] font-black uppercase tracking-[0.2em] text-text-secondary mb-4">AI Annotations</div>
                                    {selectedMetric.annotations?.map((note, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                            className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 space-y-2 group hover:border-accent-blue/30 transition-all"
                                        >
                                            <Sparkles className="w-3 h-3 text-warning mb-1" />
                                            <p className="text-[10px] font-black text-text-primary leading-tight tracking-tight uppercase">{note}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Background Atmosphere */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/5 rounded-full blur-[100px] -z-10" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <header className="flex justify-between items-end">
                <div>
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-5xl font-black gradient-text tracking-tighter uppercase"
                    >
                        Analyse Technique
                    </motion.h1>
                    <p className="text-text-secondary mt-2 font-bold uppercase tracking-[0.2em] text-[10px] flex items-center gap-3">
                        <Code2 className="w-4 h-4 text-accent-blue" />
                        Diagnostic Deep Scan • Antigravity Engine
                    </p>
                </div>
                <div className="hidden md:flex gap-4">
                    <div className="glass px-6 py-3 rounded-2xl border border-white/10 flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                        <span className="text-[9px] font-black uppercase tracking-widest text-text-primary text-secondary">Moteur IA Optimal</span>
                    </div>
                </div>
            </header>

            {/* Winner Spotlight - Skill Orbit */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass p-1 border-white/5 relative overflow-hidden rounded-[3rem]"
            >
                <div className="bg-space-900/40 p-12 md:p-16 flex flex-col lg:row-span-1 lg:flex-row items-center gap-16 rounded-[2.8rem] relative overflow-hidden">

                    {/* Orbit Visualization */}
                    <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center shrink-0">
                        {/* Background Rings */}
                        <div className="absolute inset-0 border-2 border-white/5 rounded-full" />
                        <div className="absolute inset-8 border border-white/5 rounded-full opacity-50" />

                        <div className="w-40 h-40 md:w-56 md:h-56 rounded-[2.5rem] bg-space-900 border-2 border-accent-blue/30 flex items-center justify-center text-7xl font-black shadow-[0_0_50px_rgba(59,130,246,0.1)] z-10 relative overflow-hidden">
                            {winner.name.charAt(0)}
                            <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/10 to-transparent" />
                        </div>

                        {orbitSkills.map((skill, i) => (
                            <motion.div
                                key={skill.name}
                                animate={{ rotate: 360 }}
                                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 z-20 pointer-events-none"
                                style={{ rotate: skill.angle }}
                            >
                                <motion.div
                                    className={cn("absolute top-0 left-1/2 -ml-6 -mt-6 p-4 bg-space-900/80 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl pointer-events-auto", skill.color)}
                                    animate={{ rotate: -360 - skill.angle, scale: [1, 1.1, 1] }}
                                    transition={{
                                        rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                                        scale: { duration: 4, repeat: Infinity }
                                    }}
                                >
                                    <skill.icon className="w-6 h-6" />
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex-1 text-center lg:text-left z-10">
                        <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
                            <span className="text-accent-blue font-black uppercase tracking-[0.4em] text-[10px] bg-accent-blue/10 px-4 py-1.5 rounded-xl border border-accent-blue/20">Profil Major</span>
                            <div className="flex items-center gap-1">
                                {[...Array(5)].map((_, i) => <Sparkles key={i} className="w-3 h-3 text-warning" />)}
                            </div>
                        </div>
                        <h2 className="text-5xl md:text-7xl font-black mb-10 gradient-text tracking-tighter uppercase leading-tight">{winner.name}</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            {[
                                { name: 'Expertise Code', key: 'technical', val: winner.metrics.technical, color: 'text-success', icon: Code2 },
                                { name: 'Sécurité IA', key: 'security', val: winner.metrics.security, color: 'text-accent-purple', icon: ShieldCheck },
                                { name: 'Inclusivité', key: 'wcag', val: winner.metrics.wcag, color: 'text-warning', icon: Eye }
                            ].map(m => (
                                <button
                                    key={m.key}
                                    onClick={() => setSelectedMetric({
                                        name: m.name,
                                        score: m.val,
                                        ...(metricsData as any)[m.key]
                                    })}
                                    className="p-6 bg-white/[0.02] rounded-[2rem] border border-white/5 hover:border-white/20 transition-all text-left group outline-none focus-visible:ring-4 focus-visible:ring-focus relative overflow-hidden"
                                >
                                    <p className="text-[9px] text-text-secondary uppercase font-black tracking-widest mb-3">{m.name}</p>
                                    <div className="flex items-center gap-3">
                                        <m.icon className={cn("w-6 h-6", m.color)} />
                                        <p className="text-3xl font-black tracking-tighter">{m.val}%</p>
                                    </div>
                                    <div className="absolute bottom-0 right-0 w-12 h-12 bg-white/5 rounded-tl-[1.5rem] flex items-center justify-center translate-y-2 translate-x-2 group-hover:translate-y-0 group-hover:translate-x-0 transition-transform">
                                        <ArrowRight className="w-4 h-4 text-text-secondary" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Atmosphere */}
                <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent-blue/10 rounded-full blur-[120px] pointer-events-none" />
            </motion.div>

            {/* Ranking Matrix */}
            <section className="space-y-8">
                <div className="flex justify-between items-center px-4">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-text-secondary">Classement Deep Scan</h3>
                    <div className="text-[9px] font-black uppercase text-text-secondary/50">Flux en direct v4.0</div>
                </div>

                <div className="glass rounded-[3rem] overflow-hidden border border-white/5">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse min-w-[800px]">
                            <thead className="bg-space-900 p-8 border-b border-white/5">
                                <tr>
                                    <th className="px-10 py-8 font-black text-text-secondary text-[10px] uppercase tracking-widest">Technicien</th>
                                    <th className="px-10 py-8 font-black text-text-secondary text-[10px] uppercase tracking-widest">Matrice Code</th>
                                    <th className="px-10 py-8 font-black text-text-secondary text-[10px] uppercase tracking-widest text-center">IA Security</th>
                                    <th className="px-10 py-8 font-black text-text-secondary text-[10px] uppercase tracking-widest text-center">WCAG Infras</th>
                                    <th className="px-10 py-8 font-black text-text-secondary text-[10px] uppercase tracking-widest text-right">Score Final</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 bg-space-900/20">
                                {data.candidates.map((c, i) => (
                                    <tr key={c.id} className="hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-6">
                                                <div className="w-12 h-12 rounded-2xl bg-space-900 border border-white/10 flex items-center justify-center font-black text-text-secondary group-hover:text-accent-blue group-hover:border-accent-blue/30 transition-all text-lg shadow-inner">
                                                    {c.name.charAt(0)}
                                                </div>
                                                <div className="space-y-1">
                                                    <span className="font-black text-lg tracking-tight block">{c.name}</span>
                                                    <span className="text-[9px] font-black text-text-secondary uppercase tracking-widest">Candidate #{c.id}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-6">
                                                <div className="flex-1 max-w-[150px] h-2 bg-space-900 rounded-full overflow-hidden border border-white/5">
                                                    <motion.div
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: `${c.metrics.technical}%` }}
                                                        className="h-full bg-success shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                                                    />
                                                </div>
                                                <span className="text-sm font-black text-success uppercase tracking-tighter">{c.metrics.technical}%</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-center text-sm font-black text-accent-purple tracking-tighter">
                                            {c.metrics.security}%
                                        </td>
                                        <td className="px-10 py-8 text-center text-sm font-black text-warning tracking-tighter">
                                            {c.metrics.wcag}%
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            <span className={cn(
                                                "inline-flex items-center px-6 py-2.5 rounded-2xl text-[12px] font-black tracking-widest border",
                                                i === 0 ? "bg-accent-blue/15 text-accent-blue border-accent-blue/30 shadow-[0_0_20px_rgba(59,130,246,0.1)]" : "bg-white/5 text-text-secondary border-white/5"
                                            )}>
                                                {c.score}%
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </div>
    );
}
