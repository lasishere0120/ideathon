"use client";

import { motion } from "framer-motion";
import { Bell, ArrowRight, Building2, TerminalSquare, Clock, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function NotificationsPage() {
    const [accepted, setAccepted] = useState(false);

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-32">
            <header className="space-y-2">
                <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-4xl font-black tracking-tighter text-text-primary"
                >
                    Notifications
                </motion.h1>
                <p className="text-text-secondary font-medium">Vos dernières alertes et opportunités.</p>
            </header>

            <div className="space-y-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-card p-8 border-l-4 border-l-accent-purple relative overflow-hidden group"
                >
                    {/* Background glow */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent-purple/5 rounded-full blur-3xl -z-10 group-hover:bg-accent-purple/10 transition-colors" />

                    <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                        <div className="w-16 h-16 rounded-2xl bg-accent-purple/10 flex items-center justify-center shrink-0 border border-accent-purple/20">
                            <Bell className="w-8 h-8 text-accent-purple animate-pulse" />
                        </div>

                        <div className="flex-1 space-y-3">
                            <div className="flex items-center gap-3">
                                <span className="px-2.5 py-1 rounded-md bg-accent-blue/10 text-accent-blue text-[10px] font-bold uppercase tracking-widest border border-accent-blue/20">
                                    Action Requise
                                </span>
                                <span className="text-xs text-text-secondary font-medium flex items-center gap-1.5">
                                    <Clock className="w-3 h-3" /> Il y a 2 heures
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold tracking-tight text-text-primary">
                                Vous êtes sélectionné pour un Test Technique !
                            </h2>

                            <p className="text-text-secondary max-w-2xl leading-relaxed">
                                Félicitations ! L'entreprise <strong className="text-text-primary">TechVision AI</strong> a été impressionnée par votre profil de <span className="text-accent-blue font-medium">Développeur Fullstack</span> et souhaite évaluer vos compétences techniques via un projet pratique.
                            </p>

                            <div className="flex items-center gap-6 pt-4">
                                <div className="flex items-center gap-2 text-sm text-text-secondary">
                                    <Building2 className="w-4 h-4 text-accent-purple" />
                                    TechVision AI
                                </div>
                                <div className="flex items-center gap-2 text-sm text-text-secondary">
                                    <TerminalSquare className="w-4 h-4 text-accent-blue" />
                                    Test Next.js & IA
                                </div>
                            </div>
                        </div>

                        <div className="shrink-0 w-full md:w-auto mt-4 md:mt-0">
                            {!accepted ? (
                                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                    <Link
                                        href="/student/test/techvision-1"
                                        className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-sm tracking-tight transition-all w-full btn-premium"
                                    >
                                        Consulter le Test
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </motion.div>
                            ) : (
                                <div className="flex items-center justify-center gap-2 px-8 py-4 bg-success/10 text-success rounded-xl font-bold text-sm border border-success/20 w-full">
                                    <CheckCircle2 className="w-5 h-5" />
                                    Test Accepté
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-6 border border-border-light/50 opacity-60 hover:opacity-100 transition-opacity"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-6 h-6 text-success" />
                        </div>
                        <div>
                            <h3 className="font-bold text-text-primary text-sm">Profil complété à 100%</h3>
                            <p className="text-xs text-text-secondary mt-1">Votre CV dynamique a été généré et est visible par les recruteurs.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
