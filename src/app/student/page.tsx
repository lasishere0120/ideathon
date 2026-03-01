"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Github, ArrowRight, Code2, Sparkles, Building2, MapPin, Clock, Mail, ShieldCheck, Star } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import data from "@/data.json";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function StudentLandingPage() {
    const [mounted, setMounted] = useState(false);
    const [selectedJob, setSelectedJob] = useState<string | null>(null);
    const [connectingMethod, setConnectingMethod] = useState<"github" | "gmail" | null>(null);
    const [selectedPackage, setSelectedPackage] = useState<'normal' | 'premium' | null>(null);
    const router = useRouter();

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleApply = (jobId: string) => {
        setSelectedJob(jobId);
    };

    const handleConnect = (method: "github" | "gmail") => {
        setConnectingMethod(method);
        // Simulate OAuth connection
        setTimeout(() => {
            localStorage.setItem("student_auth", method);
            localStorage.setItem("student_package", selectedPackage || 'normal');
            if (method === "github") {
                router.push("/student/dashboard");
            } else {
                router.push("/student/chat-cv");
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen relative overflow-x-hidden bg-background" role="main">
            {/* Background elements */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-accent-purple/10 rounded-full blur-[120px]" />

                {mounted && [...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            y: [0, -100, 0],
                            x: [0, Math.random() * 50 - 25, 0],
                            opacity: [0.1, 0.6, 0.1]
                        }}
                        transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, ease: "linear", delay: Math.random() * 5 }}
                        className="absolute w-1.5 h-1.5 bg-accent-blue rounded-full blur-[1px]"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`
                        }}
                    />
                ))}
            </div>

            {/* Navbar */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-950/5 px-6 py-4">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <img src="/logo.png" alt="Skillbirdger" className="h-16 object-contain" />
                    </div>
                    <div className="flex items-center gap-6">
                        <Link href="/">
                            <span className="text-xs font-bold uppercase tracking-widest text-text-secondary hover:text-slate-950 transition-colors hidden sm:block">Espace Entreprise</span>
                        </Link>
                        <button
                            onClick={() => document.getElementById('jobs-section')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-5 py-2.5 rounded-xl bg-slate-950 text-white text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-sm"
                        >
                            Connexion / Inscription
                        </button>
                    </div>
                </div>
            </nav>

            <div className="relative z-10 max-w-6xl mx-auto px-6 pt-32 pb-32">
                {/* Hero section */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="text-center mb-24"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-slate-950/10 text-sm font-bold text-accent-blue uppercase tracking-widest mb-8 shadow-sm">
                        <Sparkles className="w-4 h-4" />
                        <span>Bienvenue sur le portail étudiant</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9] text-slate-950 mb-6 drop-shadow-sm">
                        <span className="block">
                            SKILL
                        </span>
                        <span className="block gradient-text mt-2">
                            BIRDGER
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto font-medium leading-relaxed">
                        Découvre les meilleures offres Tech, postule en 1 clic avec ton profil GitHub, et laisse notre IA te matcher avec ton futur job.
                    </p>
                </motion.div>

                {/* Pricing / Packages Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-32"
                >
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-slate-950 mb-4">
                            Choisis ton Plan
                        </h2>
                        <p className="text-text-secondary font-medium">Boost ta carrière avec l'IA ou commence gratuitement.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Normal Plan */}
                        <div
                            onClick={() => setSelectedPackage('normal')}
                            className={cn(
                                "glass-card p-8 rounded-[2rem] border transition-all cursor-pointer relative overflow-hidden group",
                                selectedPackage === 'normal' ? "border-slate-950 scale-[1.02] shadow-xl" : "border-slate-950/10 hover:border-slate-950/30 hover:scale-[1.01]"
                            )}
                        >
                            <div className="absolute top-0 left-0 w-full h-1 bg-slate-950 opacity-10" />
                            <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Plan Standard</h3>
                            <div className="flex items-baseline gap-2 mb-6">
                                <span className="text-5xl font-black tracking-tighter">0€</span>
                                <span className="text-text-secondary font-bold uppercase tracking-widest text-xs">/ à vie</span>
                            </div>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-sm font-medium text-slate-950"><ShieldCheck className="w-5 h-5 text-slate-950/40" /> Accès à toutes les offres</li>
                                <li className="flex items-center gap-3 text-sm font-medium text-slate-950"><ShieldCheck className="w-5 h-5 text-slate-950/40" /> Matching IA basique</li>
                                <li className="flex items-center gap-3 text-sm font-medium text-text-secondary line-through"><Star className="w-5 h-5 text-slate-950/20" /> Recommandations détaillées de CV</li>
                                <li className="flex items-center gap-3 text-sm font-medium text-text-secondary line-through"><Star className="w-5 h-5 text-slate-950/20" /> Visibilité boostée auprès des RH</li>
                            </ul>
                            <button
                                onClick={() => document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' })}
                                className={cn(
                                    "w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-colors",
                                    selectedPackage === 'normal' ? "bg-slate-950 text-white" : "bg-slate-950/5 text-slate-950 hover:bg-slate-950 hover:text-white"
                                )}
                            >
                                Commencer Gratuitement
                            </button>
                        </div>

                        {/* Premium Plan */}
                        <div
                            onClick={() => setSelectedPackage('premium')}
                            className={cn(
                                "glass-card p-8 rounded-[2rem] border transition-all cursor-pointer relative overflow-hidden group",
                                selectedPackage === 'premium' ? "border-accent-purple scale-[1.02] shadow-xl shadow-accent-purple/10" : "border-accent-purple/30 hover:border-accent-purple/60 hover:scale-[1.01]"
                            )}
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-purple/10 rounded-full blur-[60px] -z-10 group-hover:bg-accent-purple/20 transition-colors" />
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-blue to-accent-purple" />

                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-2xl font-black uppercase tracking-tight text-accent-purple">Premium AI</h3>
                                <span className="bg-accent-purple/10 text-accent-purple text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-accent-purple/20">Populaire</span>
                            </div>

                            <div className="flex items-baseline gap-2 mb-6">
                                <span className="text-5xl font-black tracking-tighter text-slate-950">9€</span>
                                <span className="text-text-secondary font-bold uppercase tracking-widest text-xs">/ mois</span>
                            </div>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3 text-sm font-bold text-slate-950"><Star className="w-5 h-5 text-accent-purple" /> Conseils IA Ultra-Personnalisés</li>
                                <li className="flex items-center gap-3 text-sm font-bold text-slate-950"><Star className="w-5 h-5 text-accent-purple" /> Classement en temps réel estimé</li>
                                <li className="flex items-center gap-3 text-sm font-medium text-slate-950"><ShieldCheck className="w-5 h-5 text-success" /> Recommandations de Formations Précises</li>
                                <li className="flex items-center gap-3 text-sm font-medium text-slate-950"><ShieldCheck className="w-5 h-5 text-success" /> Priorité de vue pour les recruteurs</li>
                            </ul>
                            <button
                                onClick={() => document.getElementById('auth-section')?.scrollIntoView({ behavior: 'smooth' })}
                                className={cn(
                                    "w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-sm",
                                    selectedPackage === 'premium' ? "bg-accent-purple text-white hover:bg-accent-purple/90" : "bg-accent-purple/10 text-accent-purple hover:bg-accent-purple hover:text-white"
                                )}
                            >
                                Souscrire et Connecter
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* Job Offers Section */}
                <motion.div
                    id="jobs-section"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-8 scroll-mt-24"
                >
                    <div className="flex items-center justify-between mb-8 pb-4 border-b border-slate-950/10">
                        <h2 className="text-3xl font-black uppercase tracking-tight text-slate-950">Offres Disponibles</h2>
                        <span className="px-4 py-1.5 rounded-full bg-slate-950/5 text-text-secondary text-sm font-bold border border-slate-950/10">
                            {data.jobs.length} Offre{data.jobs.length > 1 ? 's' : ''}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {data.jobs.map((job, idx) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + idx * 0.1 }}
                                className="glass-card p-8 group flex flex-col h-full relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-blue/5 rounded-bl-[100px] -z-10 group-hover:bg-accent-blue/10 transition-colors" />

                                <div className="mb-6 flex">
                                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-950/10 text-slate-950 flex items-center justify-center font-black text-xl shadow-sm">
                                        {job.company.charAt(0)}
                                    </div>
                                </div>

                                <h3 className="text-2xl font-black tracking-tight mb-2 text-slate-950 group-hover:text-accent-blue transition-colors line-clamp-2">
                                    {job.title}
                                </h3>

                                <div className="space-y-2 mb-6 text-xs font-bold uppercase tracking-widest text-text-secondary">
                                    <div className="flex items-center gap-2">
                                        <Building2 className="w-4 h-4 text-accent-blue" /> {job.company}
                                    </div>
                                    <div className="flex flex-wrap gap-4">
                                        <div className="flex items-center gap-2">
                                            <MapPin className="w-4 h-4 text-accent-purple" /> Full Remote
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-success" /> {job.duration}
                                        </div>
                                    </div>
                                </div>

                                <p className="text-sm text-text-secondary leading-relaxed mb-8 flex-1 line-clamp-3">
                                    {job.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                                    {job.keywords.slice(0, 3).map((kw: string) => (
                                        <span key={kw} className="px-3 py-1.5 rounded-xl bg-slate-950/5 border border-slate-950/10 text-[10px] font-black uppercase tracking-wider text-slate-950">
                                            {kw}
                                        </span>
                                    ))}
                                    {job.keywords.length > 3 && (
                                        <span className="px-3 py-1.5 rounded-xl bg-slate-950/5 border border-slate-950/10 text-[10px] font-black uppercase tracking-wider text-text-secondary">
                                            +{job.keywords.length - 3}
                                        </span>
                                    )}
                                </div>

                                <button
                                    onClick={() => handleApply(job.id)}
                                    className="w-full mt-auto py-4 rounded-2xl text-xs font-black uppercase tracking-widest btn-premium flex items-center justify-center gap-2 group/btn"
                                >
                                    Prouver mon niveau <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* GitHub Connect Modal */}
            <AnimatePresence>
                {selectedJob && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-white border border-slate-950/10 rounded-3xl p-8 max-w-md w-full relative overflow-hidden shadow-2xl"
                        >
                            <button
                                onClick={() => connectingMethod === null && setSelectedJob(null)}
                                className="absolute top-6 right-6 text-text-secondary hover:text-slate-950 transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            <div className="text-center mb-8 pt-4">
                                <div className="w-20 h-20 bg-accent-blue/10 rounded-3xl flex items-center justify-center mx-auto mb-6 relative">
                                    <div className="absolute inset-0 bg-accent-blue/20 rounded-3xl blur animate-pulse" />
                                    <Github className="w-10 h-10 text-accent-blue relative z-10" />
                                </div>
                                <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Connexion Requise</h3>
                                <p className="text-text-secondary text-sm font-medium mb-6">
                                    Pour postuler à cette offre, inscrivez-vous avec votre compte GitHub ou Gmail.
                                </p>
                            </div>

                            <div className="space-y-4">
                                <button
                                    onClick={() => handleConnect("github")}
                                    disabled={connectingMethod !== null}
                                    className={cn(
                                        "w-full py-4 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all btn-github",
                                        connectingMethod === "github" ? "opacity-70 cursor-wait" : ""
                                    )}
                                >
                                    {connectingMethod === "github" ? (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                                className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
                                            />
                                            Connexion via GitHub...
                                        </>
                                    ) : (
                                        <>
                                            <Github className="w-5 h-5" />
                                            Continuer avec GitHub
                                        </>
                                    )}
                                </button>

                                <button
                                    onClick={() => handleConnect("gmail")}
                                    disabled={connectingMethod !== null}
                                    className={cn(
                                        "w-full py-4 rounded-2xl text-xs font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all btn-gmail",
                                        connectingMethod === "gmail" ? "opacity-70 cursor-wait" : ""
                                    )}
                                >
                                    {connectingMethod === "gmail" ? (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                                                className="w-5 h-5 border-2 border-slate-950/30 border-t-slate-950 rounded-full"
                                            />
                                            Connexion via Gmail...
                                        </>
                                    ) : (
                                        <>
                                            <Mail className="w-5 h-5" />
                                            Continuer avec Gmail
                                        </>
                                    )}
                                </button>
                            </div>

                            <div className="mt-6 flex items-center justify-center gap-4 text-[10px] font-bold uppercase tracking-widest text-text-secondary">
                                <span className="flex items-center gap-1.5"><Code2 className="w-3.5 h-3.5" /> Sécurisé</span>
                                <span className="w-1 h-1 rounded-full bg-slate-950/20" />
                                <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> Analyse IA privée</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
