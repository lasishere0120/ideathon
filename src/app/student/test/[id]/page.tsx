"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileArchive, ArrowRight, CheckCircle2, ShieldCheck, TerminalSquare, Clock, AlertCircle, Building2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function TestSubmissionPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const uploadedFile = e.dataTransfer.files[0];
            if (uploadedFile.name.endsWith('.zip') || uploadedFile.name.endsWith('.rar')) {
                setFile(uploadedFile);
            } else {
                alert("Veuillez uploader un fichier au format .zip ou .rar");
            }
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
        }
    };

    const handleSubmit = () => {
        if (!file) return;
        setIsSubmitting(true);
        // Simulate upload and AI processing start
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);

            // Redirect back to dashboard after a delay
            setTimeout(() => {
                router.push('/student/dashboard');
            }, 3000);
        }, 2500);
    };

    if (isSuccess) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="glass-card p-12 flex flex-col items-center text-center max-w-lg border-success/30"
                >
                    <div className="w-24 h-24 rounded-full bg-success/10 flex items-center justify-center mb-8 relative">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", delay: 0.2 }}
                        >
                            <CheckCircle2 className="w-12 h-12 text-success" />
                        </motion.div>
                        <div className="absolute inset-0 border-4 border-success/30 rounded-full animate-ping" />
                    </div>

                    <h2 className="text-3xl font-black uppercase tracking-tight text-text-primary mb-4">Projet Transmis !</h2>
                    <p className="text-text-secondary font-medium leading-relaxed">
                        Votre code source a été envoyé avec succès sécurisé. Le "Code X-Ray" de l'entreprise est en cours d'analyse de votre projet.
                    </p>

                    <div className="mt-8 flex items-center gap-2 text-sm text-text-secondary font-bold uppercase tracking-widest px-4 py-2 bg-slate-800 rounded-lg">
                        Retour au dashboard en cours <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>...</motion.span>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-32">
            <header className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent-blue/10 text-accent-blue text-xs font-bold uppercase tracking-widest border border-accent-blue/20">
                    <TerminalSquare className="w-4 h-4" /> Évaluation Technique
                </div>
                <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-4xl md:text-5xl font-black tracking-tighter text-text-primary"
                >
                    Test: From Campus to Career App
                </motion.h1>
                <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-text-secondary">
                    <span className="flex items-center gap-2"><Building2 className="w-4 h-4 text-accent-purple" /> TechVision AI</span>
                    <span className="flex items-center gap-2 text-warning"><Clock className="w-4 h-4" /> Limite: 48h restantes</span>
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
                {/* Instructions Column */}
                <div className="md:col-span-1 space-y-6">
                    <div className="glass p-6 rounded-3xl border border-white/5 bg-slate-900/50">
                        <h3 className="font-black uppercase tracking-widest text-sm text-text-primary mb-4 border-b border-white/5 pb-4">
                            Instructions
                        </h3>
                        <ul className="space-y-4 text-sm text-text-secondary leading-relaxed font-medium">
                            <li className="flex gap-3">
                                <span className="text-accent-blue font-black">01</span>
                                Uploader uniquement l'archive `.zip` ou `.rar` de votre projet.
                            </li>
                            <li className="flex gap-3">
                                <span className="text-accent-blue font-black">02</span>
                                Ne pas inclure le dossier `node_modules` ni le dossier `.git`.
                            </li>
                            <li className="flex gap-3">
                                <span className="text-accent-blue font-black">03</span>
                                Assurez-vous d'inclure un fichier `README.md` clair avec les instructions d'installation.
                            </li>
                        </ul>
                    </div>

                    <div className="glass p-6 rounded-3xl border border-accent-purple/20 bg-accent-purple/5">
                        <div className="flex items-center gap-3 mb-2">
                            <AlertCircle className="w-5 h-5 text-accent-purple" />
                            <h4 className="font-bold text-text-primary text-sm">Analyse IA Active</h4>
                        </div>
                        <p className="text-xs text-text-secondary leading-relaxed">
                            Votre code sera analysé par notre système "Code X-Ray" pour évaluer la qualité de l'architecture, la sécurité et l'innovation.
                        </p>
                    </div>
                </div>

                {/* Upload Zone */}
                <div className="md:col-span-2">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                            "glass-card p-10 h-full min-h-[400px] flex flex-col items-center justify-center text-center border-2 border-dashed transition-all relative overflow-hidden",
                            isDragging ? "border-accent-blue bg-accent-blue/5 scale-[1.02]" : "border-border-light hover:border-accent-purple/50",
                            file ? "border-success bg-success/5" : ""
                        )}
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                    >
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            accept=".zip,.rar"
                            onChange={handleFileChange}
                        />

                        <AnimatePresence mode="wait">
                            {!file ? (
                                <motion.div
                                    key="upload-prompt"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex flex-col items-center"
                                >
                                    <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-6 shadow-inner">
                                        <Upload className="w-8 h-8 text-text-secondary" />
                                    </div>
                                    <h3 className="text-xl font-bold text-text-primary mb-2">Glissez votre projet ici</h3>
                                    <p className="text-text-secondary text-sm mb-6 max-w-xs">
                                        Fichiers supportés: ZIP, RAR (Max: 50MB)
                                    </p>
                                    <label
                                        htmlFor="file-upload"
                                        className="btn-premium px-8 py-4 bg-white text-slate-950 hover:bg-neutral-200 rounded-xl font-black text-xs uppercase tracking-widest cursor-pointer shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
                                    >
                                        Parcourir mes fichiers
                                    </label>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="file-selected"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="flex flex-col items-center w-full"
                                >
                                    <div className="w-24 h-24 rounded-2xl bg-success/10 border border-success/20 flex items-center justify-center mb-6 shadow-lg shadow-success/10">
                                        <FileArchive className="w-12 h-12 text-success" />
                                    </div>
                                    <h3 className="text-xl font-bold text-text-primary mb-1 truncate w-full max-w-xs">
                                        {file.name}
                                    </h3>
                                    <p className="text-success text-sm font-bold uppercase tracking-widest mb-8">
                                        {(file.size / (1024 * 1024)).toFixed(2)} MB • Prêt à l'envoi
                                    </p>

                                    <div className="flex gap-4 w-full max-w-sm">
                                        <button
                                            onClick={() => setFile(null)}
                                            className="flex-1 py-4 px-6 rounded-xl border border-border-light text-text-secondary hover:text-text-primary hover:bg-slate-800 transition-colors font-bold text-xs uppercase tracking-widest"
                                            disabled={isSubmitting}
                                        >
                                            Changer
                                        </button>
                                        <button
                                            onClick={handleSubmit}
                                            disabled={isSubmitting}
                                            className="flex-[2] py-4 px-6 rounded-xl bg-accent-blue hover:bg-blue-600 text-white font-black text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                                                    Cryptage...
                                                </>
                                            ) : (
                                                <>
                                                    Soumettre le Code <ShieldCheck className="w-4 h-4 group-hover:scale-110 transition-transform" />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
