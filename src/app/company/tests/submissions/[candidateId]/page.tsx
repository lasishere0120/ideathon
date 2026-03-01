"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Cpu, Code2, AlertTriangle, CheckCircle2, FileCode2, Package, GitBranch, ArrowRight, XCircle, Terminal } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CodeXRayDashboard({ params }: { params: { candidateId: string } }) {
    const router = useRouter();
    const [isScanning, setIsScanning] = useState(true);
    const [scanProgress, setScanProgress] = useState(0);

    // Simulated scan sequence
    useEffect(() => {
        if (!isScanning) return;

        const interval = setInterval(() => {
            setScanProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => setIsScanning(false), 500);
                    return 100;
                }
                return prev + 5;
            });
        }, 150);

        return () => clearInterval(interval);
    }, [isScanning]);

    const handleDecision = (accepted: boolean) => {
        // Trigger notification / match update logic here usually
        alert(`Décision enregistrée : ${accepted ? 'Talent Sélectionné' : 'Candidature Refusée'}`);
        router.push('/company/candidates');
    };

    return (
        <div className="space-y-6 pb-24">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="px-2.5 py-1 rounded-md bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest border border-accent/20 flex items-center gap-1.5">
                            <Cpu className="w-3 h-3" /> IA Code X-Ray
                        </span>
                        <span className="text-sm font-medium text-text-secondary">
                            Candidat #{params.candidateId}
                        </span>
                    </div>
                    <h1 className="text-3xl font-black tracking-tighter text-text-primary flex items-center gap-3">
                        Analyse du Projet ZIP
                        {isScanning && (
                            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="w-5 h-5 border-2 border-text-primary border-t-transparent rounded-full" />
                        )}
                    </h1>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

                {/* File Tree Simulation */}
                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-white border border-border-subtle rounded-2xl p-6 shadow-sm h-full">
                        <h3 className="font-bold text-sm text-text-primary mb-6 flex items-center gap-2 border-b border-border-subtle pb-4">
                            <Package className="w-4 h-4 text-text-secondary" /> build_project.zip
                        </h3>
                        <div className="space-y-3 font-mono text-xs text-text-secondary">
                            <div className="flex items-center gap-2 group cursor-default">
                                <FileCode2 className="w-4 h-4 text-accent group-hover:text-accent-hover transition-colors" />
                                <span className="font-semibold text-text-primary group-hover:text-accent transition-colors">package.json</span>
                            </div>
                            <div className="flex items-center gap-2 pl-4">
                                <GitBranch className="w-3.5 h-3.5" />
                                <span>src/</span>
                            </div>
                            <div className="flex items-center gap-2 pl-8 text-text-primary">
                                <FileCode2 className="w-3.5 h-3.5 text-blue-500" />
                                <span>app.tsx</span>
                            </div>
                            <div className="flex items-center gap-2 pl-8">
                                <FileCode2 className="w-3.5 h-3.5 text-yellow-500" />
                                <span>utils.ts</span>
                            </div>
                            <div className="flex items-center gap-2 pl-8">
                                <FileCode2 className="w-3.5 h-3.5 text-green-500" />
                                <span>constants.ts</span>
                            </div>
                            <div className="flex items-center gap-2 pl-4">
                                <GitBranch className="w-3.5 h-3.5" />
                                <span>components/</span>
                            </div>
                            <div className="flex items-center gap-2 pl-8">
                                <FileCode2 className="w-3.5 h-3.5 text-blue-400" />
                                <span>Header.tsx</span>
                            </div>
                            <div className="flex items-center gap-2 pl-8">
                                <FileCode2 className="w-3.5 h-3.5 text-blue-400" />
                                <span>Button.tsx</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <FileCode2 className="w-4 h-4 text-text-secondary" />
                                <span>README.md</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Scanning Area */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="bg-space-900 border border-border-strong rounded-3xl p-8 relative overflow-hidden shadow-lg min-h-[400px] flex flex-col justify-center">
                        {/* Fake Code Background */}
                        <div className="absolute inset-0 opacity-20 pointer-events-none font-mono text-[10px] text-accent p-6 select-none overflow-hidden blur-[1px]">
                            {`function createServer(options) {
  const handler = options.handler;
  return new Promise((resolve, reject) => {
    try {
      const server = http.createServer((req, res) => {
        handler(req, res).catch(err => {
          res.statusCode = 500;
          res.end('Internal Error');
        });
      });
      server.listen(options.port, () => resolve(server));
    } catch (e) {
      reject(e);
    }
  });
}
`}
                        </div>

                        {isScanning ? (
                            <div className="relative z-10 flex flex-col items-center justify-center text-center">
                                <div className="w-full max-w-lg mb-8 relative">
                                    <div className="h-1 bg-white/10 rounded-full overflow-hidden w-full">
                                        <motion.div
                                            className="h-full bg-accent relative"
                                            initial={{ width: '0%' }}
                                            animate={{ width: `${scanProgress}%` }}
                                            transition={{ ease: "linear" }}
                                        >
                                            <div className="absolute top-0 right-0 bottom-0 w-20 bg-gradient-to-r from-transparent to-white/50 blur-sm" />
                                        </motion.div>
                                    </div>
                                    <div className="absolute -top-12 left-0 right-0 flex justify-between text-xs font-mono font-bold text-accent">
                                        <span>INIT_SCAN</span>
                                        <span>{scanProgress}%</span>
                                    </div>
                                </div>
                                <Terminal className="w-8 h-8 text-accent mb-4 animate-pulse" />
                                <h3 className="text-xl font-bold text-white tracking-widest uppercase mb-2">Analyse Statique en cours</h3>
                                <p className="text-text-secondary text-sm font-mono max-w-sm">Dépaquetage de l'archive et construction de l'AST...</p>
                            </div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-4"
                            >
                                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center">
                                    <Code2 className="w-8 h-8 text-success mb-3" />
                                    <h4 className="text-white font-bold text-xl mb-1">Architecture</h4>
                                    <span className="text-success font-black text-3xl">92<span className="text-lg">/100</span></span>
                                    <p className="text-text-secondary text-xs mt-2 font-medium">Composants bien structurés (SOLID)</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden">
                                    <div className="absolute top-0 w-full h-1 bg-warning/50" />
                                    <AlertTriangle className="w-8 h-8 text-warning mb-3" />
                                    <h4 className="text-white font-bold text-xl mb-1">Performance</h4>
                                    <span className="text-warning font-black text-3xl">78<span className="text-lg">/100</span></span>
                                    <p className="text-text-secondary text-xs mt-2 font-medium">Quelques re-renders inutiles détectés</p>
                                </div>
                                <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center relative overflow-hidden">
                                    <div className="absolute top-0 w-full h-1 bg-accent/50" />
                                    <ShieldCheck className="w-8 h-8 text-accent mb-3" />
                                    <h4 className="text-white font-bold text-xl mb-1">Clean Code</h4>
                                    <span className="text-accent font-black text-3xl">88<span className="text-lg">/100</span></span>
                                    <p className="text-text-secondary text-xs mt-2 font-medium">Variables typées, peu de dette technique</p>
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Action Bar */}
                    <AnimatePresence>
                        {!isScanning && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white border border-border-strong rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6"
                            >
                                <div>
                                    <h3 className="font-bold text-text-primary text-lg flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5 text-success" /> Verdict IA: Recommandé
                                    </h3>
                                    <p className="text-sm text-text-secondary mt-1 max-w-md line-clamp-2">
                                        Ce code indique un niveau d'expertise solide correspondant aux attentes du poste de Développeur Fullstack.
                                    </p>
                                </div>

                                <div className="flex w-full sm:w-auto gap-4 shrink-0">
                                    <button
                                        onClick={() => handleDecision(false)}
                                        className="flex-1 sm:flex-none px-6 py-3 rounded-xl border border-border-strong text-text-secondary hover:text-error hover:bg-error/5 hover:border-error/30 font-bold tracking-tight transition-all flex items-center justify-center gap-2"
                                    >
                                        <XCircle className="w-4 h-4" /> Refuser
                                    </button>
                                    <button
                                        onClick={() => handleDecision(true)}
                                        className="flex-1 sm:flex-none px-8 py-3 rounded-xl bg-text-primary hover:bg-space-900 text-white font-bold tracking-tight transition-all shadow-md flex items-center justify-center gap-2"
                                    >
                                        Sélectionner ce Talent <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
