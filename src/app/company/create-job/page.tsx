"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Tag, Clock, AlignLeft, Sparkles, Target, Zap, Info } from "lucide-react";
import { useState, useMemo } from "react";
import { cn } from "@/lib/utils";

function CircularMatchPreview({ score }: { score: number }) {
    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="relative w-28 h-28 flex items-center justify-center group">
            <svg className="w-full h-full -rotate-90">
                <circle
                    cx="56"
                    cy="56"
                    r={radius}
                    className="stroke-slate-100 fill-none"
                    strokeWidth="6"
                />
                <motion.circle
                    cx="56"
                    cy="56"
                    r={radius}
                    className="stroke-blue-600 fill-none"
                    strokeWidth="6"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1, ease: "easeOut" }}
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-xl font-bold text-slate-900">{score}%</span>
                <span className="text-[7px] font-bold uppercase text-blue-600 tracking-widest">Match Probable</span>
            </div>
        </div>
    );
}

export default function CreateJobPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [description, setDescription] = useState("");
    const [detectedKeywords, setDetectedKeywords] = useState<{ id: number, word: string }[]>([]);
    const [tags, setTags] = useState(["Laravel", "PHP", "Security", "MySQL"]);

    const matchScore = useMemo(() => {
        let score = 40;
        if (description.length > 50) score += 15;
        if (tags.length > 3) score += 20;
        if (description.toLowerCase().includes("senior") || description.toLowerCase().includes("expert")) score += 10;
        return Math.min(score, 98);
    }, [description, tags]);

    const handleDescChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value;
        setDescription(val);

        const keywords = ["laravel", "security", "wcag", "react", "php", "javascript", "tailwind", "mysql", "architecture", "docker"];
        const words = val.trim().split(/[\s,.]+/);
        const lastWord = words[words.length - 1]?.toLowerCase() || "";

        if (keywords.includes(lastWord) && !detectedKeywords.some(k => k.word === lastWord)) {
            const newKw = { id: Date.now(), word: lastWord };
            setDetectedKeywords(prev => [...prev, newKw]);

            const prettyWord = lastWord.charAt(0).toUpperCase() + lastWord.slice(1);
            if (!tags.includes(prettyWord)) {
                setTags(prev => [...prev, prettyWord]);
            }

            setTimeout(() => {
                setDetectedKeywords(prev => prev.filter(k => k.id !== newKw.id));
            }, 1000);
        }
    };

    const removeTag = (tagToRemove: string) => {
        setTags(tags.filter(t => t !== tagToRemove));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => setIsSubmitting(false), 1500);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-12" role="main">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-slate-200 pb-10">
                <div className="space-y-1">
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-4xl font-bold tracking-tight text-slate-900"
                    >
                        Nouvelle Offre
                    </motion.h1>
                    <p className="text-slate-500 font-medium flex items-center gap-2">
                        <Zap className="w-4 h-4 text-amber-500" />
                        Configuration Predictive Match • IA temps réel
                    </p>
                </div>

                <div className="bg-white px-8 py-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-8">
                    <CircularMatchPreview score={matchScore} />
                    <div className="max-w-[180px] space-y-1">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-900">Probabilité de succès</div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                            Analyse en direct basée sur la sémantique de l'offre.
                        </p>
                    </div>
                </div>
            </header>

            {/* Subtle Keyword Notification */}
            <div className="fixed top-10 right-10 z-[100] space-y-2">
                <AnimatePresence>
                    {detectedKeywords.map((kw) => (
                        <motion.div
                            key={kw.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="p-3 bg-blue-600 text-white shadow-xl rounded-lg font-bold text-[10px] uppercase tracking-widest flex items-center gap-2"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            {kw.word} détecté
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-10"
            >
                <div className="lg:col-span-2 space-y-10">
                    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label htmlFor="job-title" className="text-xs font-bold text-slate-700">Titre de l'Opportunité</label>
                            <input
                                id="job-title"
                                type="text"
                                placeholder="ex: Architecte Système Laravel"
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:bg-white focus:border-blue-500 transition-all font-medium text-sm outline-none focus:ring-2 focus:ring-blue-100"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="duration" className="text-xs font-bold text-slate-700">Type de Engagement</label>
                            <input
                                id="duration"
                                type="text"
                                placeholder="ex: CDI / Long Terme"
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 focus:bg-white focus:border-blue-500 transition-all font-medium text-sm outline-none focus:ring-2 focus:ring-blue-100"
                            />
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-8">
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-bold text-slate-700 flex items-center gap-2">
                                    <Tag className="w-4 h-4 text-blue-600" /> Matrice de Compétences
                                </label>
                                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 uppercase">
                                    {tags.length} Détectés
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-2 p-6 bg-slate-50 border border-slate-100 rounded-xl min-h-[100px]">
                                <AnimatePresence>
                                    {tags.map(tag => (
                                        <motion.span
                                            key={tag}
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            className="px-3 py-1.5 rounded-lg bg-white shadow-sm text-slate-700 text-[11px] font-bold flex items-center gap-2 border border-slate-200 transition-all hover:border-blue-300 group"
                                        >
                                            {tag}
                                            <button
                                                type="button"
                                                onClick={() => removeTag(tag)}
                                                className="text-slate-400 hover:text-red-500 transition-colors"
                                                aria-label={`Supprimer ${tag}`}
                                            >
                                                ×
                                            </button>
                                        </motion.span>
                                    ))}
                                </AnimatePresence>
                                <input
                                    type="text"
                                    placeholder="Ajouter une compétence..."
                                    className="bg-transparent border-none outline-none text-xs font-medium ml-2 flex-1 placeholder:text-slate-400"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            const val = e.currentTarget.value.trim();
                                            if (val && !tags.includes(val)) {
                                                setTags([...tags, val]);
                                                e.currentTarget.value = "";
                                            }
                                        }
                                    }}
                                />
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label htmlFor="desc" className="text-xs font-bold text-slate-700 flex items-center gap-2">
                                <AlignLeft className="w-4 h-4 text-blue-600" /> Descriptif Expert
                            </label>
                            <textarea
                                id="desc"
                                rows={8}
                                value={description}
                                onChange={handleDescChange}
                                placeholder="Rédigez vos besoins techniques pour activer l'analyse live..."
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-6 py-4 focus:bg-white focus:border-blue-500 transition-all font-medium text-sm outline-none focus:ring-2 focus:ring-blue-100 leading-relaxed resize-none"
                                required
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                            <Info className="w-4 h-4 text-indigo-500" /> IA Insights
                        </h3>
                        <div className="space-y-4">
                            <div className="p-4 rounded-lg bg-indigo-50/30 border border-indigo-100 space-y-1">
                                <div className="text-[10px] font-bold uppercase text-indigo-600 tracking-wider">Conseil Sémantique</div>
                                <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                                    L'ajout de "Architecture" augmente vos chances de matcher avec des profils Senior de 25%.
                                </p>
                            </div>
                            <div className="p-4 rounded-lg bg-emerald-50/30 border border-emerald-100 space-y-1">
                                <div className="text-[10px] font-bold uppercase text-emerald-600 tracking-wider">Disponibilité</div>
                                <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                                    Large pool de talents trouvé pour Laravel/PHP dans votre région.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={cn(
                                "w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-xl transition-all flex items-center justify-center gap-3 shadow-sm text-sm tracking-tight",
                                isSubmitting && "opacity-50 grayscale"
                            )}
                        >
                            {isSubmitting ? (
                                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>Activer Match IA <Target className="w-4 h-4" /></>
                            )}
                        </button>
                        <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                            Algorithmes Antigravity v4.2
                        </p>
                    </div>
                </div>
            </motion.form>
        </div>
    );
}
