"use client";

import Link from "next/link";
import { motion, useSpring, useTransform, animate } from "framer-motion";
import { Briefcase, Users, FileCheck, ArrowUpRight, Target, Info, Sparkles } from "lucide-react";
import data from "@/data.json";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

function AnimatedCounter({ value }: { value: number | string }) {
    const [display, setDisplay] = useState(0);
    const target = typeof value === "number" ? value : parseInt(value);

    useEffect(() => {
        const controls = animate(0, target, {
            duration: 2,
            onUpdate: (latest) => setDisplay(Math.round(latest)),
        });
        return () => controls.stop();
    }, [target]);

    return <span>{display}{typeof value === "string" && value.includes("%") ? "%" : ""}</span>;
}

export default function CompanyDashboard() {
    const { stats, jobs } = data;

    const statCards = [
        { label: "Offres Actives", value: stats.activeOffers, icon: Briefcase, color: "text-blue-600", bg: "bg-blue-50", trend: "+2 ce mois" },
        { label: "Candidats Matchés", value: stats.totalCandidates, icon: Users, color: "text-indigo-600", bg: "bg-indigo-50", trend: "12 nouveaux" },
        { label: "Tests en attente", value: stats.pendingTests, icon: FileCheck, color: "text-emerald-600", bg: "bg-emerald-50", trend: "Priorité haute" },
        { label: "Taux de Match moyen", value: "85%", icon: Target, color: "text-amber-600", bg: "bg-amber-50", trend: "Stable" },
    ];

    return (
        <div className="space-y-12" role="main">
            <header className="flex justify-between items-end">
                <div className="space-y-1">
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-4xl font-bold tracking-tight text-slate-900"
                    >
                        Tableau de Bord
                    </motion.h1>
                    <p className="text-slate-500 text-sm font-medium">
                        Bienvenue sur votre espace de recrutement entreprise.
                    </p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm text-[11px] font-semibold text-slate-600">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    Système Opérationnel
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                        className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-all hover:shadow-md group"
                    >
                        <div className="flex justify-between items-start">
                            <div className={cn("p-3 rounded-lg border", stat.bg, stat.color, "border-current/10")}>
                                <stat.icon className="w-6 h-6" aria-hidden="true" />
                            </div>
                            <span className="text-[10px] font-bold text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                                {stat.trend}
                            </span>
                        </div>
                        <div className="mt-6">
                            <h3 className="text-3xl font-bold tracking-tight text-slate-900">
                                <AnimatedCounter value={stat.value} />
                            </h3>
                            <p className="text-slate-500 text-xs font-medium mt-1 uppercase tracking-wider">{stat.label}</p>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.4 }}
                    className="lg:col-span-2 bg-white p-8 rounded-xl border border-slate-200 shadow-sm"
                >
                    <div className="flex justify-between items-center mb-8">
                        <div className="flex items-center gap-3">
                            <h2 className="text-xl font-bold tracking-tight text-slate-900">Dernières Offres</h2>
                            <span className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[10px] font-bold rounded border border-blue-100 uppercase">IA Analysées</span>
                        </div>
                        <button className="text-blue-600 text-xs font-bold hover:underline">
                            Tout voir →
                        </button>
                    </div>
                    <div className="space-y-4">
                        {jobs.map((job) => (
                            <Link
                                href="/company/candidates"
                                key={job.id}
                                className="flex items-center justify-between p-5 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-slate-50 transition-all group cursor-pointer"
                            >
                                <div className="space-y-1">
                                    <h4 className="font-bold text-lg text-slate-900 group-hover:text-blue-600 transition-colors">{job.title}</h4>
                                    <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                                        <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-slate-400" /> {job.duration}</span>
                                        <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-slate-400" /> {job.matches} candidats</span>
                                    </div>
                                </div>
                                <div className="hidden xl:flex gap-2">
                                    {job.keywords.slice(0, 3).map(kw => (
                                        <span key={kw} className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-semibold rounded border border-slate-200">
                                            {kw}
                                        </span>
                                    ))}
                                </div>
                                <div className="p-2.5 rounded-lg border border-slate-200 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <ArrowUpRight className="w-5 h-5" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.4 }}
                    className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm"
                >
                    <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-8">Fil d'Activité</h2>
                    <div className="space-y-8 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                        {[
                            { text: "Nouveau match 95% pour Laravel", time: "Maintenant", color: "bg-blue-500" },
                            { text: "Test validé par Sarah B.", time: "il y a 2h", color: "bg-emerald-500" },
                            { text: "Offre 'React Expert' publiée", time: "Hier", color: "bg-indigo-500" },
                        ].map((item, i) => (
                            <div key={i} className="flex gap-5 items-start relative pl-8">
                                <div className={cn("absolute left-0 top-1.5 w-5 h-5 rounded-full border-4 border-white shadow-sm z-10", item.color)} />
                                <div className="space-y-1">
                                    <p className="text-sm text-slate-900 font-bold leading-tight">{item.text}</p>
                                    <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">{item.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
