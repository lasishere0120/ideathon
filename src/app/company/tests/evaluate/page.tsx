"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { WorkflowSteps } from "@/components/WorkflowSteps";
import { Search, Loader2, Sparkles, Shield, Cpu, Accessibility, FileCode, Trophy, ArrowLeftRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

const scanSteps = [
    { text: "Initialisation du Core IA...", icon: Loader2 },
    { text: "Vérification de la Sécurité...", icon: Shield },
    { text: "Évaluation de la Scalabilité...", icon: Cpu },
    { text: "Validation de la Conformité WCAG...", icon: Accessibility },
    { text: "Analyse de la Qualité du Code...", icon: FileCode },
    { text: "Génération du Rapport Final...", icon: Sparkles },
    { text: "Succès ! Classement mis à jour.", icon: Trophy },
];

export default function TestEvaluation() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStep(prev => {
                if (prev < scanSteps.length - 1) return prev + 1;
                return prev;
            });
        }, 800);

        const progressTimer = setInterval(() => {
            setProgress(prev => {
                if (prev < 100) return prev + 1;
                return prev;
            });
        }, 40);

        const transitionTimer = setTimeout(() => {
            router.push("/company/tests/results");
        }, 6000);

        return () => {
            clearInterval(interval);
            clearInterval(progressTimer);
            clearTimeout(transitionTimer);
        };
    }, [router]);

    const StepIcon = scanSteps[currentStep].icon;

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-0 w-full">
                <WorkflowSteps currentStep={4} />
            </div>

            {/* Scanning background effect */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <motion.div
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-full h-1 bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent shadow-[0_0_20px_#3B82F6]"
                />
            </div>

            <div className="relative z-10 w-full max-w-2xl text-center space-y-12">
                {/* Circular Loader */}
                <div className="relative w-64 h-64 mx-auto">
                    <svg className="w-full h-full -rotate-90">
                        <circle
                            cx="128"
                            cy="128"
                            r="120"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="4"
                            className="text-white/5"
                        />
                        <motion.circle
                            cx="128"
                            cy="128"
                            r="120"
                            fill="none"
                            stroke="var(--accent-blue)"
                            strokeWidth="6"
                            strokeDasharray="754"
                            animate={{ strokeDashoffset: 754 - (754 * progress) / 100 }}
                            transition={{ duration: 0.1 }}
                            strokeLinecap="round"
                            className="drop-shadow-[0_0_8px_#3B82F6]"
                        />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2">
                        <motion.div
                            key={currentStep}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="p-6 rounded-full bg-accent-blue/10 border border-accent-blue/30 shadow-[0_0_40px_rgba(59,130,246,0.2)]"
                        >
                            <StepIcon className={cn(
                                "w-16 h-16 text-accent-blue",
                                currentStep === 0 && "animate-spin"
                            )} />
                        </motion.div>
                        <div className="text-4xl font-black tabular-nums">{progress}%</div>
                    </div>
                </div>

                <div className="space-y-6">
                    <h2 className="text-3xl font-black tracking-[0.2em] uppercase gradient-text">Analyse IA en cours</h2>

                    <AnimatePresence mode="wait">
                        <motion.p
                            key={currentStep}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-text-secondary font-black uppercase tracking-[0.3em] text-xs h-4"
                        >
                            {scanSteps[currentStep].text}
                        </motion.p>
                    </AnimatePresence>
                </div>

                {/* Shimmering Scan Rows */}
                <div className="grid grid-cols-4 gap-4 px-10">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="h-1.5 bg-white/5 rounded-full overflow-hidden relative border border-white/5">
                            <motion.div
                                animate={{ x: ["-100%", "100%"] }}
                                transition={{ duration: 1.5 + i * 0.2, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-purple/50 to-transparent shadow-[0_0_10px_#8B5CF6]"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Background ambiance particles */}
            {[...Array(10)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        y: [-20, 20],
                        opacity: [0.2, 0.4, 0.2],
                    }}
                    transition={{
                        duration: 3 + i,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute w-1 h-1 bg-accent-blue rounded-full blur-sm"
                    style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`
                    }}
                />
            ))}
        </div>
    );
}
