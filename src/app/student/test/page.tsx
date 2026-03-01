"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileType, CheckCircle, Clock, AlertCircle, Play, ChevronRight, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StudentTestSpace() {
    const [isDragging, setIsDragging] = useState(false);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isComplete, setIsComplete] = useState(false);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const simulateUpload = (file: File) => {
        setUploadedFile(file);
        setIsUploading(true);
        setUploadProgress(0);

        // Simulate progress
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsUploading(false);
                    setIsComplete(true);
                    return 100;
                }
                return prev + 10;
            });
        }, 300);
    };

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            simulateUpload(files[0]);
        }
    }, []);

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            simulateUpload(files[0]);
        }
    };

    return (
        <div className="p-8 max-w-6xl mx-auto min-h-screen" role="main">
            <div className="mb-12">
                <div className="flex items-center gap-3 text-sm font-bold text-text-secondary uppercase tracking-widest mb-4">
                    <span>Dashboard</span>
                    <ChevronRight className="w-4 h-4" />
                    <span>TechCorp</span>
                    <ChevronRight className="w-4 h-4" />
                    <span className="text-slate-950">Test Technique</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
                    Challenge <span className="text-accent-blue">React Senior</span>
                </h1>
                <div className="flex items-center gap-4 text-xs font-black uppercase tracking-widest text-text-secondary">
                    <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/5 border border-slate-950/10">
                        <Clock className="w-4 h-4" /> Temps alloué : 48h
                    </span>
                    <span className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-warning/10 text-warning border border-warning/20">
                        <AlertCircle className="w-4 h-4" /> Échéance : Demain 23:59
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Instructions Column */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="glass-card p-8 rounded-[2rem] h-full">
                        <h2 className="text-xl font-black uppercase tracking-widest mb-6 flex items-center gap-2">
                            <Info className="w-5 h-5 text-accent-blue" />
                            Consignes
                        </h2>

                        <div className="prose prose-invert prose-sm">
                            <p className="text-text-secondary leading-relaxed">
                                Développez une application "To-Do" avancée en React avec les fonctionnalités suivantes :
                            </p>
                            <ul className="text-sm font-medium text-text-secondary space-y-2 mt-4 ml-4 list-disc marker:text-accent-blue">
                                <li>Gestion d'état complexe (Redux ou Context API).</li>
                                <li>Persistance des données via LocalStorage ou Firebase.</li>
                                <li>Animations fluides pour l'ajout/suppression (Framer Motion bonus).</li>
                                <li>Tests unitaires basiques (Jest/RTL).</li>
                            </ul>

                            <h3 className="text-sm font-black uppercase tracking-widest text-slate-950 mt-8 mb-4">Livrables Attendus</h3>
                            <ul className="text-sm font-medium text-text-secondary space-y-2 ml-4 list-disc marker:text-warning">
                                <li>Archive `.zip` contenant le code source.</li>
                                <li>Ne pas inclure le dossier `node_modules`.</li>
                                <li>Lien vers un repo GitHub optionnel.</li>
                            </ul>
                        </div>

                        <button className="w-full mt-8 py-4 rounded-xl border border-slate-950/20 hover:bg-slate-950/5 text-slate-950 transition-colors text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2">
                            <Play className="w-4 h-4" /> Voir l'énoncé complet PDF
                        </button>
                    </div>
                </div>

                {/* Upload Column */}
                <div className="lg:col-span-2">
                    <div className="glass-card p-8 rounded-[2.5rem] h-full flex flex-col justify-center relative overflow-hidden">
                        {/* Status Overlay when complete */}
                        <AnimatePresence>
                            {isComplete && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="absolute inset-0 z-20 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-8"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", bounce: 0.5 }}
                                        className="w-24 h-24 rounded-full bg-success/20 border-2 border-success/50 flex items-center justify-center mb-6"
                                    >
                                        <CheckCircle className="w-12 h-12 text-success" />
                                    </motion.div>
                                    <h2 className="text-3xl font-black uppercase tracking-tighter mb-4">Test Envoyé avec Succès !</h2>
                                    <p className="text-text-secondary font-medium mb-8 max-w-md">
                                        Notre IA ou les recruteurs de TechCorp vont analyser ton code. Tu recevras une notification dès que les résultats seront disponibles.
                                    </p>
                                    <button className="px-8 py-4 rounded-2xl bg-white text-slate-950 font-black uppercase tracking-widest hover:bg-neutral-200 transition-colors">
                                        Retour au Dashboard
                                    </button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            className={cn(
                                "flex-1 rounded-[2rem] border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-12 text-center relative",
                                isDragging
                                    ? "border-accent-blue bg-accent-blue/5 scale-[1.02]"
                                    : "border-slate-950/10 hover:border-slate-950/20 bg-slate-950/5",
                                isUploading ? "pointer-events-none opacity-50" : ""
                            )}
                        >
                            <input
                                type="file"
                                accept=".zip,.rar,.tar.gz"
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
                                onChange={handleFileInput}
                                disabled={isUploading || isComplete}
                            />

                            <div className="w-20 h-20 rounded-full bg-slate-950/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <UploadCloud className={cn("w-10 h-10 transition-colors", isDragging ? "text-accent-blue" : "text-text-secondary")} />
                            </div>

                            <h3 className="text-xl font-black tracking-tight mb-2">
                                Glissez-déposez votre archive ici
                            </h3>
                            <p className="text-sm font-medium text-text-secondary mb-8">
                                ou cliquez pour parcourir vos fichiers (.zip uniquement)
                            </p>

                            <div className="px-4 py-2 rounded-xl bg-slate-950/5 border border-slate-950/10 text-xs font-bold uppercase tracking-widest text-text-secondary flex items-center gap-2">
                                <FileType className="w-4 h-4" /> Taille max : 50MB
                            </div>
                        </div>

                        {/* Upload Progress Indicator */}
                        <AnimatePresence>
                            {isUploading && (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="mt-8 p-6 rounded-2xl bg-slate-950/5 border border-slate-950/10"
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <FileType className="w-5 h-5 text-accent-blue" />
                                            <div>
                                                <p className="font-bold text-sm truncate max-w-[200px] text-slate-950">{uploadedFile?.name}</p>
                                                <p className="text-xs text-text-secondary">{(uploadedFile?.size || 0) / 1024 / 1024 > 1 ? `${((uploadedFile?.size || 0) / 1024 / 1024).toFixed(2)} MB` : `${((uploadedFile?.size || 0) / 1024).toFixed(2)} KB`}</p>
                                            </div>
                                        </div>
                                        <span className="font-black text-accent-blue">{uploadProgress}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-950/10 rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-accent-blue rounded-full"
                                            initial={{ width: 0 }}
                                            animate={{ width: `${uploadProgress}%` }}
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                    </div>
                </div>
            </div>
        </div>
    );
}
