"use client";

import { motion } from "framer-motion";
import { Check, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
    { id: 1, name: "Sélection", description: "Candidats" },
    { id: 2, name: "Lancement", description: "Paramètres" },
    { id: 3, name: "Monitoring", description: "Suivi" },
    { id: 4, name: "Évaluation", description: "IA" },
    { id: 5, name: "Finalisation", description: "Classement" },
];

interface WorkflowStepsProps {
    currentStep: number;
}

export function WorkflowSteps({ currentStep }: WorkflowStepsProps) {
    return (
        <div className="w-full py-8">
            <div className="flex items-center justify-between max-w-4xl mx-auto relative px-4">
                {/* Connecting Line */}
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-100 -translate-y-1/2 -z-10" />
                <motion.div
                    className="absolute top-1/2 left-0 h-0.5 bg-blue-600 -translate-y-1/2 -z-10"
                    initial={{ width: "0%" }}
                    animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                />

                {steps.map((step) => {
                    const isCompleted = currentStep > step.id;
                    const isActive = currentStep === step.id;

                    return (
                        <div key={step.id} className="flex flex-col items-center gap-3 relative">
                            <motion.div
                                initial={false}
                                animate={{
                                    scale: isActive ? 1.15 : 1,
                                    backgroundColor: isCompleted || isActive ? "#2563EB" : "#F8FAFC",
                                    borderColor: isCompleted || isActive ? "#2563EB" : "#E2E8F0",
                                }}
                                className={cn(
                                    "w-10 h-10 rounded-full border-2 flex items-center justify-center transition-colors relative z-10",
                                    isActive ? "shadow-[0_0_15px_rgba(37,99,235,0.2)]" : ""
                                )}
                            >
                                {isCompleted ? (
                                    <Check className="w-5 h-5 text-white" />
                                ) : (
                                    <span className={cn(
                                        "text-xs font-bold",
                                        isActive ? "text-white" : "text-slate-400"
                                    )}>
                                        {step.id}
                                    </span>
                                )}
                            </motion.div>

                            <div className="text-center absolute top-14">
                                <p className={cn(
                                    "text-[10px] font-bold uppercase tracking-wider whitespace-nowrap",
                                    isActive ? "text-slate-900" : "text-slate-400"
                                )}>
                                    {step.name}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
