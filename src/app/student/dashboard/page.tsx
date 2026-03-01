"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Target, Sparkles, ArrowUpRight, CheckCircle2, Briefcase, MapPin, DollarSign, Award, X, Bell, User, Clock, ChevronRight, Zap, Building2 } from "lucide-react";
import data from "@/data.json";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function StudentDashboard() {
    const { jobs } = data; // We reuse jobs from data.json but view them from a student perspective
    const router = useRouter();

    const [userName, setUserName] = useState("Alex");
    const [authMethod, setAuthMethod] = useState<string | null>(null);
    const [showMatchModal, setShowMatchModal] = useState(false);
    const [selectedJobForMatch, setSelectedJobForMatch] = useState<any>(null);
    const [isCalculatingMatch, setIsCalculatingMatch] = useState(false);
    const [matchScore, setMatchScore] = useState<number | null>(null);
    const [notifications, setNotifications] = useState<{ id: string, message: string, read: boolean, actionUrl?: string, actionText?: string }[]>([]);
    const [showNotifications, setShowNotifications] = useState(false);
    const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
    const [candidateRank, setCandidateRank] = useState<{ rank: number, total: number } | null>(null);
    const [trainingRecommendation, setTrainingRecommendation] = useState<string | null>(null);
    const [isPremium, setIsPremium] = useState(false);

    useEffect(() => {
        const auth = localStorage.getItem("student_auth");
        const pkg = localStorage.getItem("student_package");
        setIsPremium(pkg === "premium");

        if (!auth) {
            router.push("/student");
            return;
        }

        setAuthMethod(auth);

        if (auth === "gmail") {
            const profile = localStorage.getItem("chatbot_profile");
            if (profile) {
                const parsed = JSON.parse(profile);
                setUserName(parsed.name.split(" ")[0]);
            } else {
                setUserName("Invité");
            }
        } else if (auth === "github") {
            setUserName("AlexDev");
        }
    }, [router]);

    const handleApply = (job: any) => {
        if (appliedJobs.includes(job.id)) return;

        setSelectedJobForMatch(job);
        setShowMatchModal(true);
        setIsCalculatingMatch(true);
        setMatchScore(null);

        // Simulate AI matching computation
        setTimeout(() => {
            const score = Math.floor(Math.random() * 20) + 75; // Random score between 75 and 95
            setMatchScore(score);
            setIsCalculatingMatch(false);
            setAppliedJobs(prev => [...prev, job.id]);

            // Mock ranking and recommendations
            setCandidateRank({ rank: Math.floor(Math.random() * 5) + 1, total: Math.floor(Math.random() * 40) + 20 });
            const recommendations = [
                "Formation: 'Maîtrise de l'Architecture Microservices'",
                "Atelier: 'Tests Unitaires Avancés avec Jest'",
                "Documentation: 'Best Practices CI/CD'",
                "Cours: 'Optimisation de la Performance Web'"
            ];
            setTrainingRecommendation(recommendations[Math.floor(Math.random() * recommendations.length)]);

            // Simulate company acceptance logic
            if (score >= 80) {
                setTimeout(() => {
                    setNotifications(prev => [{
                        id: Date.now().toString(),
                        message: `L'entreprise ${job.company} a retenu votre profil pour le poste de ${job.title} ! Veuillez passer le test technique.`,
                        read: false,
                        actionUrl: "/student/test",
                        actionText: "Passer le test technique"
                    }, ...prev]);
                }, 5000); // Delayed to appear on dashboard after closing modal
            }
        }, 2000);
    };

    // Mock student data
    const studentStats = {
        globalRank: 12,
        totalCandidates: 50,
        completedTests: 2,
        profileScore: 88
    };

    return (
        <div className="min-h-screen bg-background p-4 md:p-8" role="main">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Modern Header */}
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 glass-card bg-white p-8 rounded-[2rem] border border-slate-950/5 relative shadow-sm">
                    {/* Background Blur Container */}
                    <div className="absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none">
                        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-blue/5 rounded-full blur-[100px]" />
                    </div>

                    <div className="relative z-10 flex items-center gap-6">
                        <div className="w-20 h-20 rounded-3xl bg-slate-950/5 border border-slate-950/10 flex items-center justify-center relative shadow-sm">
                            <User className="w-10 h-10 text-slate-950/50" />
                            <div className="absolute -bottom-2 -right-2 bg-success text-slate-950 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg border-2 border-slate-950">
                                PRO
                            </div>
                        </div>
                        <div>
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="inline-flex items-center gap-2 text-accent-blue text-xs font-black uppercase tracking-widest mb-2"
                            >
                                <Award className="w-4 h-4" /> Profil Vérifié via {authMethod === "github" ? "GitHub" : "Gmail"}
                            </motion.div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-3xl md:text-5xl font-black tracking-tight text-slate-950"
                            >
                                Bonjour, <span className="gradient-text">{userName}</span>
                            </motion.h1>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="flex w-full md:w-auto gap-3 relative z-50"
                    >
                        <div className="relative">
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className="w-14 h-14 rounded-2xl bg-white border border-slate-950/10 hover:border-slate-950/20 transition-all flex items-center justify-center shadow-sm relative"
                            >
                                <Bell className="w-6 h-6 text-slate-950" />
                                {notifications.filter(n => !n.read).length > 0 && (
                                    <span className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse" />
                                )}
                            </button>

                            <AnimatePresence>
                                {showNotifications && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                        className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white border border-slate-950/10 rounded-2xl shadow-xl z-[100] overflow-hidden"
                                    >
                                        <div className="p-4 border-b border-slate-950/5 bg-slate-50 flex justify-between items-center">
                                            <h3 className="font-black text-sm uppercase tracking-widest text-slate-950">Notifications</h3>
                                            <span className="text-xs font-bold text-accent-blue bg-accent-blue/10 px-2 py-1 rounded-lg">{notifications.length}</span>
                                        </div>
                                        <div className="max-h-80 overflow-y-auto">
                                            {notifications.length === 0 ? (
                                                <div className="p-6 text-center text-text-secondary text-sm font-medium">
                                                    Aucune notification pour le moment.
                                                </div>
                                            ) : (
                                                notifications.map(notif => (
                                                    <div
                                                        key={notif.id}
                                                        onClick={() => setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, read: true } : n))}
                                                        className={cn("p-4 border-b border-slate-950/5 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer flex gap-3", !notif.read && "bg-accent-blue/5")}
                                                    >
                                                        <div className="w-8 h-8 rounded-full bg-success/20 text-success flex items-center justify-center shrink-0">
                                                            <CheckCircle2 className="w-4 h-4" />
                                                        </div>
                                                        <div className="flex-1">
                                                            <p className="text-xs font-medium text-slate-950 leading-relaxed">{notif.message}</p>
                                                            {notif.actionUrl && notif.actionText && (
                                                                <Link href={notif.actionUrl} className="mt-2 inline-block">
                                                                    <button className="px-3 py-1.5 rounded-lg bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-colors">
                                                                        {notif.actionText}
                                                                    </button>
                                                                </Link>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <Link href="/student/cv" className="flex-1 md:flex-none">
                            <button className="w-full md:w-auto h-14 px-6 rounded-2xl bg-white border border-slate-950/10 hover:border-slate-950/20 transition-colors text-slate-950 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-sm">
                                <Sparkles className="w-4 h-4 text-accent-blue" /> Mon CV / Profil
                            </button>
                        </Link>
                    </motion.div>
                </header>

                {/* Top Metrics Row - Bento Grid Style */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card bg-white p-6 rounded-3xl border border-slate-950/5 flex items-center gap-5 hover:bg-slate-950/5 transition-colors shadow-sm">
                        <div className="w-14 h-14 rounded-2xl bg-accent-blue/10 flex items-center justify-center text-accent-blue border border-accent-blue/20">
                            <Trophy className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest mb-1">Classement</p>
                            <p className="text-3xl font-black text-slate-950">Top {Math.round((studentStats.globalRank / studentStats.totalCandidates) * 100)}%</p>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card bg-white p-6 rounded-3xl border border-slate-950/5 flex items-center gap-5 hover:bg-slate-950/5 transition-colors shadow-sm">
                        <div className="w-14 h-14 rounded-2xl bg-success/10 flex items-center justify-center text-success border border-success/20">
                            <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest mb-1">Tests Réussis</p>
                            <p className="text-3xl font-black text-slate-950">{studentStats.completedTests}</p>
                        </div>
                    </motion.div>

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card bg-white p-6 rounded-3xl border border-slate-950/5 flex items-center gap-5 hover:bg-slate-950/5 transition-colors shadow-sm">
                        <div className="w-14 h-14 rounded-2xl bg-accent-purple/10 flex items-center justify-center text-accent-purple border border-accent-purple/20">
                            <Zap className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-[10px] text-text-secondary font-black uppercase tracking-widest mb-1">Force Profil</p>
                            <div className="flex items-end gap-2">
                                <p className="text-3xl font-black text-slate-950">{studentStats.profileScore}%</p>
                                <span className="text-xs text-text-secondary font-bold mb-1.5">/ 100</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Main Split Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Recommendations */}
                    <div className="space-y-6">
                        {/* Profile Gauge */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 }}
                            className="glass-card p-8 rounded-3xl relative overflow-hidden"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-sm font-black uppercase tracking-widest text-text-secondary">Prochaine étape</h3>
                                <Target className="w-5 h-5 text-accent-blue" />
                            </div>

                            <p className="text-2xl font-black leading-tight mb-6">
                                Atteins 100% pour débloquer les offres Premium.
                            </p>

                            <div className="space-y-4">
                                <div className="h-2 w-full bg-slate-950/5 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }} animate={{ width: `${studentStats.profileScore}%` }} transition={{ duration: 1.5, ease: "easeOut" }}
                                        className="h-full bg-gradient-to-r from-accent-blue to-accent-purple"
                                    />
                                </div>

                                <ul className="space-y-2">
                                    <li className="flex items-center gap-3 text-sm font-bold text-text-secondary group hover:text-slate-950 transition-colors cursor-pointer">
                                        <div className="w-4 h-4 rounded-full border-2 border-slate-950/20 flex-shrink-0 group-hover:border-accent-blue transition-colors" />
                                        Passer un test de dev (10%)
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-bold text-text-secondary group hover:text-slate-950 transition-colors cursor-pointer">
                                        <div className="w-4 h-4 rounded-full border-2 border-slate-950/20 flex-shrink-0 group-hover:border-accent-blue transition-colors" />
                                        Ajouter un projet perso (2%)
                                    </li>
                                </ul>
                            </div>
                        </motion.div>

                        {/* AI Tip */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                            className={cn("p-[1px] rounded-3xl", isPremium ? "bg-gradient-to-r from-accent-purple to-accent-blue shadow-lg shadow-accent-purple/10" : "bg-accent-purple/5 border border-accent-purple/10")}
                        >
                            <div className="bg-white/95 backdrop-blur-xl p-8 rounded-[calc(1.5rem-1px)] h-full">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={cn("w-8 h-8 rounded-xl flex items-center justify-center", isPremium ? "bg-accent-purple text-white shadow-md shadow-accent-purple/30" : "bg-accent-purple/20 text-accent-purple")}>
                                            <Sparkles className="w-4 h-4" />
                                        </div>
                                        <h3 className={cn("text-sm font-black uppercase tracking-widest", isPremium ? "bg-clip-text text-transparent bg-gradient-to-r from-accent-purple to-accent-blue" : "text-accent-purple")}>
                                            {isPremium ? "Insight Premium IA" : "Conseil de l'IA"}
                                        </h3>
                                    </div>
                                    {isPremium && <span className="bg-accent-purple/10 text-accent-purple text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-md border border-accent-purple/20">PRO</span>}
                                </div>

                                {isPremium ? (
                                    <div className="space-y-3">
                                        <p className="text-sm text-slate-950 font-bold">Analyse Approfondie : Vous avez un excellent matching potentiel avec l'offre {jobs[0]?.title}.</p>
                                        <ul className="text-sm text-text-secondary leading-relaxed font-medium space-y-2 mt-2">
                                            <li className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" /> <span className="flex-1">Point fort: Maîtrise des technos modernes signalée dans vos projets persos.</span></li>
                                            <li className="flex gap-2 items-start"><Target className="w-4 h-4 text-accent-blue mt-0.5 shrink-0" /> <span className="flex-1">Conseil d'action: Mettez en avant votre expérience avec TypeScript.</span></li>
                                            <li className="flex gap-2 items-start"><Zap className="w-4 h-4 text-accent-purple mt-0.5 shrink-0" /> <span className="flex-1">Prédiction: L'entreprise recrute activement dans les 48h.</span></li>
                                        </ul>
                                    </div>
                                ) : (
                                    <p className="text-sm text-text-secondary leading-relaxed font-medium">
                                        "Tu as un profil très orienté Frontend. Je te conseille vivement de postuler à l'offre <strong>{jobs[0]?.title}</strong> pour laquelle tu as un excellent matching potentiel ! N'hésite pas à le faire vite."
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column: Job List */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between pb-2 border-b border-white/5">
                            <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                                <Briefcase className="w-6 h-6 text-accent-blue" />
                                Offres Taillées Pour Toi
                            </h2>
                            <span className="text-xs font-bold text-text-secondary px-3 py-1 bg-white/5 rounded-lg">{jobs.length} dispo</span>
                        </div>

                        <div className="space-y-4">
                            {jobs.map((job, idx) => (
                                <motion.div
                                    key={job.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + idx * 0.1 }}
                                    className="glass-card p-5 md:p-6 rounded-[2rem] hover:border-accent-blue/30 transition-all flex flex-col md:flex-row gap-6 relative overflow-hidden group"
                                >
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent-blue/10 to-transparent rounded-bl-[100px] -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    <div className="w-16 h-16 rounded-2xl bg-slate-950 flex items-center justify-center shrink-0 border border-white/10 shadow-lg group-hover:scale-105 transition-transform">
                                        <Building2 className="w-8 h-8 text-white/50 group-hover:text-accent-blue transition-colors" />
                                    </div>

                                    <div className="flex-1 space-y-3">
                                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                                            <h3 className="text-xl font-black tracking-tight group-hover:text-accent-blue transition-colors">{job.title}</h3>
                                            {idx === 0 && (
                                                <span className="px-3 py-1 bg-accent-blue text-slate-950 text-[10px] font-black uppercase tracking-widest rounded-lg shrink-0 w-fit">
                                                    Match Parfait
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex flex-wrap items-center gap-4 text-[10px] sm:text-xs font-bold uppercase tracking-widest text-text-secondary">
                                            <span className="flex items-center gap-1.5"><Building2 className="w-3.5 h-3.5" /> {job.company}</span>
                                            <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:block" />
                                            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Remote</span>
                                            <span className="w-1 h-1 rounded-full bg-white/20 hidden sm:block" />
                                            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {job.duration}</span>
                                        </div>

                                        <div className="flex flex-wrap gap-2 pt-1">
                                            {job.keywords.slice(0, 4).map((kw: string) => (
                                                <span key={kw} className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-text-secondary group-hover:border-white/20 transition-colors">
                                                    {kw}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center shrink-0 mt-4 md:mt-0">
                                        <button
                                            onClick={() => handleApply(job)}
                                            disabled={appliedJobs.includes(job.id)}
                                            className={cn(
                                                "w-full md:w-auto px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2",
                                                appliedJobs.includes(job.id) ? "bg-slate-950/5 text-text-secondary cursor-not-allowed border border-transparent" : "bg-white text-slate-950 hover:bg-neutral-200 hover:scale-105 active:scale-95 border border-slate-950/10 shadow-sm"
                                            )}
                                        >
                                            {appliedJobs.includes(job.id) ? "Candidature Envoyée" : "Postuler"} {!appliedJobs.includes(job.id) && <ArrowUpRight className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Match Modal */}
            <AnimatePresence>
                {showMatchModal && selectedJobForMatch && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-white border border-slate-950/10 rounded-[2.5rem] p-8 max-w-lg w-full relative overflow-hidden flex flex-col items-center text-center shadow-2xl"
                        >
                            <button
                                onClick={() => !isCalculatingMatch ? setShowMatchModal(false) : null}
                                className="absolute top-6 right-6 text-text-secondary hover:text-slate-950 transition-colors"
                                disabled={isCalculatingMatch}
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="w-20 h-20 bg-accent-blue/10 rounded-3xl flex items-center justify-center mb-6 relative">
                                {isCalculatingMatch ? (
                                    <>
                                        <div className="absolute inset-0 bg-accent-blue/20 rounded-3xl blur animate-pulse" />
                                        <Sparkles className="w-10 h-10 text-accent-blue relative z-10 animate-pulse" />
                                    </>
                                ) : (
                                    <Target className="w-10 h-10 text-accent-blue relative z-10" />
                                )}
                            </div>

                            <h3 className="text-2xl font-black uppercase tracking-tight mb-2">
                                {isCalculatingMatch ? "Analyse IA en cours..." : "Score de Compatibilité"}
                            </h3>
                            <p className="text-text-secondary text-sm font-medium mb-8">
                                {isCalculatingMatch
                                    ? `Nous croisons tes compétences avec l'offre de ${selectedJobForMatch.company}.`
                                    : `Voici ton affinité estimée pour le poste de ${selectedJobForMatch.title}.`}
                            </p>

                            {!isCalculatingMatch && matchScore !== null && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", bounce: 0.5 }}
                                    className="flex flex-col items-center justify-center mb-8 w-full"
                                >
                                    <div className="relative w-40 h-40 flex items-center justify-center mb-6">
                                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                                            <circle cx="50" cy="50" r="45" className="fill-none stroke-slate-950/5" strokeWidth="8" />
                                            <motion.circle
                                                cx="50" cy="50" r="45"
                                                className={cn("fill-none", matchScore >= 80 ? "stroke-success" : "stroke-accent-blue")}
                                                strokeWidth="8" strokeDasharray={`${matchScore * 2.83} 283`}
                                                initial={{ strokeDasharray: "0 283" }}
                                                animate={{ strokeDasharray: `${matchScore * 2.83} 283` }}
                                                transition={{ duration: 1.5, ease: "easeOut" }}
                                                strokeLinecap="round"
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                                            <span className="text-4xl font-black">{matchScore}%</span>
                                        </div>
                                    </div>

                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="w-full px-5 py-6 rounded-2xl bg-success/5 border border-success/20 flex flex-col items-center justify-center gap-3 text-center mt-2 relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-success/5 animate-pulse" />
                                        <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center shrink-0 relative z-10">
                                            <CheckCircle2 className="w-6 h-6 text-success" />
                                        </div>
                                        <div className="relative z-10 w-full mt-2">
                                            <p className="text-sm font-black uppercase tracking-widest text-slate-950">Candidature Envoyée !</p>
                                            <p className="text-sm font-medium text-text-secondary mt-2 mb-6 leading-relaxed">Ton profil a été partagé avec {selectedJobForMatch.company}. En attente de leur retour...</p>

                                            {candidateRank && (
                                                <div className="bg-white/60 p-4 rounded-xl mb-4 border border-success/10 text-left">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <div className="flex items-center gap-2">
                                                            <Trophy className="w-4 h-4 text-accent-blue" />
                                                            <span className="text-xs font-black uppercase tracking-widest text-slate-950">Classement en direct</span>
                                                        </div>
                                                        {isPremium && <span className="bg-accent-purple/10 text-accent-purple text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-sm border border-accent-purple/20">Premium</span>}
                                                    </div>
                                                    <p className="text-sm font-bold text-success">
                                                        Classé {candidateRank.rank}{candidateRank.rank === 1 ? 'er' : 'ème'} sur {candidateRank.total} candidats !
                                                    </p>
                                                    {isPremium && (
                                                        <p className="text-xs font-medium text-text-secondary mt-1">
                                                            Les RH verront votre candidature en priorité {candidateRank.rank === 1 ? 'absolue' : 'élevée'}.
                                                        </p>
                                                    )}
                                                </div>
                                            )}

                                            {trainingRecommendation && (
                                                <div className="bg-accent-purple/5 p-4 rounded-xl mb-6 border border-accent-purple/10 text-left">
                                                    <div className="flex items-center justify-between mb-1">
                                                        <div className="flex items-center gap-2">
                                                            <Zap className="w-4 h-4 text-accent-purple" />
                                                            <span className="text-xs font-black uppercase tracking-widest text-slate-950 flex-1">Recommandation IA</span>
                                                        </div>
                                                        {isPremium && <span className="bg-accent-purple/10 text-accent-purple text-[8px] font-black uppercase tracking-widest px-2 py-0.5 rounded-sm border border-accent-purple/20">Premium</span>}
                                                    </div>

                                                    {isPremium ? (
                                                        <div className="space-y-2 mt-2">
                                                            <p className="text-xs font-medium text-slate-950 border-l-2 border-accent-purple pl-2">
                                                                Il vous manque <strong>GraphQL</strong> pour atteindre 98% de matching.
                                                            </p>
                                                            <p className="text-xs font-medium text-text-secondary italic">
                                                                Notre plan d'entraînement rapide pour vous :
                                                            </p>
                                                            <ul className="text-[11px] font-bold text-accent-purple space-y-1 mt-1 pl-2 list-disc list-inside">
                                                                <li>Suivre la doc officielle GraphQL sur 2h.</li>
                                                                <li>Implémenter une requête Apollo client.</li>
                                                                <li>Formation recommandée: {trainingRecommendation.split(':')[1] || trainingRecommendation}</li>
                                                            </ul>
                                                        </div>
                                                    ) : (
                                                        <>
                                                            <p className="text-xs font-medium text-text-secondary">Pour augmenter votre score sur vos prochaines offres similaires, nous vous conseillons cette ressource :</p>
                                                            <p className="text-xs font-bold text-accent-purple mt-2 block">{trainingRecommendation}</p>
                                                        </>
                                                    )}
                                                </div>
                                            )}

                                            <button
                                                onClick={() => setShowMatchModal(false)}
                                                className="w-full py-4 rounded-xl bg-slate-950 text-white text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-colors shadow-sm"
                                            >
                                                Retour au tableau de bord
                                            </button>
                                        </div>
                                    </motion.div>
                                </motion.div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
