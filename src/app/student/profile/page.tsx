"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, User, Send, Sparkles, Code2, Database, Layout, Briefcase, Link as LinkIcon, CheckCircle2, RotateCcw, AlertCircle, HelpCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import chatbotFlow from "@/data/chatbot-flow.json";

type Option = {
    label: string;
    nextStep?: string;
    action?: string;
};

type Step = {
    id: string;
    progress: number;
    question: string;
    extractTo: string | null;
    placeholder?: string;
    options?: Option[];
    nextStep?: string;
};

type Message = {
    id: string;
    text: string;
    sender: "bot" | "user";
    options?: Option[];
    isError?: boolean;
};

type StudentData = {
    name: string;
    role: string;
    experience: string;
    links: string;
    skills: string;
};

export default function StudentProfileChat() {
    // 1. Visibilité du statut du système (Progress bar logic via JSON)
    const [currentStepId, setCurrentStepId] = useState<string>("WELCOME");
    const [progress, setProgress] = useState(0);

    // Internal state
    const [messages, setMessages] = useState<Message[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    // 3. Contrôle utilisateur et liberté (History tracking for undo)
    const [history, setHistory] = useState<string[]>([]);

    const [collectedData, setCollectedData] = useState<StudentData>({
        name: "",
        role: "",
        experience: "",
        links: "",
        skills: ""
    });

    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Initial load
    useEffect(() => {
        const initialStep = chatbotFlow.steps.find(s => s.id === "WELCOME");
        if (initialStep) {
            triggerBotMessage(initialStep);
        }
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const getCurrentStep = () => chatbotFlow.steps.find(s => s.id === currentStepId);

    // Format text with collected data variables (ex: {name})
    const formatText = (text: string) => {
        let formatted = text;
        Object.keys(collectedData).forEach(key => {
            const val = collectedData[key as keyof StudentData];
            if (val) {
                formatted = formatted.replace(`{${key}}`, val);
            }
        });
        return formatted;
    };

    const triggerBotMessage = (step: Step, isUndo: boolean = false) => {
        setIsTyping(true);
        setCurrentStepId(step.id);

        if (!isUndo) {
            setHistory(prev => [...prev, step.id]);
        }

        setProgress(step.progress);

        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, {
                id: Date.now().toString() + "_bot",
                text: formatText(step.question),
                sender: "bot",
                options: step.options
            }]);
        }, 800);
    };

    // 5. Prévention des erreurs (Validation before processing)
    const validateInput = (text: string, currentStep: Step | undefined) => {
        if (!text.trim()) return false;

        // Example logic: if asking for link, optionally check for format or just accept if it's "Non"
        if (currentStep?.extractTo === "links" && !text.includes("http") && text.toLowerCase() !== "non") {
            // Return error UI hint (9. Aider à diagnostiquer les erreurs)
            setMessages(prev => [...prev, {
                id: Date.now().toString() + "_err",
                text: "Ceci ne ressemble pas à un lien valide (http://... ou https://...). Si tu n'en as pas, tape juste 'Non'.",
                sender: "bot",
                isError: true
            }]);
            return false;
        }

        return true;
    };

    const handleInputSubmit = (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        const step = getCurrentStep();
        const userText = inputValue.trim();

        if (!validateInput(userText, step)) return;

        setInputValue("");

        // Add user message
        setMessages(prev => [...prev, { id: Date.now().toString(), text: userText, sender: "user" }]);
        processUserResponse(userText, step);
    };

    const handleOptionSelect = (option: Option) => {
        setMessages(prev => [...prev, { id: Date.now().toString(), text: option.label, sender: "user" }]);

        const step = getCurrentStep();
        // If the option prescribes a specific next step, we use it as the user text/intention
        processUserResponse(option.label, step, option.nextStep);
    };

    const processUserResponse = (userResponseText: string, currentStep: Step | undefined, explicitNextStepId?: string) => {
        if (!currentStep) return;

        // Extract data if necessary
        if (currentStep.extractTo) {
            setCollectedData(prev => ({
                ...prev,
                [currentStep.extractTo as keyof StudentData]: userResponseText
            }));
        }

        // Determine next step
        const nextId = explicitNextStepId || currentStep.nextStep;

        if (nextId) {
            const nextStepObj = chatbotFlow.steps.find(s => s.id === nextId);
            if (nextStepObj) {
                triggerBotMessage(nextStepObj);
            }
        }
    };

    // 3. Contrôle utilisateur et liberté (Undo mechanism)
    const handleUndo = () => {
        if (history.length <= 1) return; // Can't go back behind WELCOME

        // Remove current step from history
        const newHistory = [...history];
        newHistory.pop();

        const prevStepId = newHistory[newHistory.length - 1];
        setHistory(newHistory);

        const prevStepObj = chatbotFlow.steps.find(s => s.id === prevStepId);

        // Clear extracted data for the step we are undoing (if any)
        const currentStepObj = getCurrentStep();
        if (currentStepObj?.extractTo) {
            setCollectedData(prev => ({ ...prev, [currentStepObj.extractTo as string]: "" }));
        }

        if (prevStepObj) {
            setMessages(prev => [...prev, {
                id: Date.now().toString() + "_system",
                text: "— Retour à l'étape précédente —",
                sender: "bot",
                isError: true // Repurpose error UI for system notices
            }]);
            triggerBotMessage(prevStepObj, true);
        }
    };

    const step = getCurrentStep();

    return (
        <div className="min-h-[calc(100vh-2rem)] p-4 md:p-8 flex flex-col xl:flex-row gap-8 max-w-[1400px] mx-auto" role="main">
            {/* Sidebar / Info */}
            <div className="xl:w-1/3 space-y-8 flex flex-col">
                <div className="glass-card p-8 rounded-[2.5rem] border border-slate-950/5 sticky top-8 relative overflow-hidden flex-1 flex flex-col">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/5 rounded-full blur-[80px] pointer-events-none" />

                    <div className="flex justify-between items-start mb-6 relative z-10">
                        <div className="w-16 h-16 rounded-3xl bg-accent-blue/20 border border-accent-blue/30 flex items-center justify-center shadow-lg shadow-accent-blue/10">
                            <Sparkles className="w-8 h-8 text-accent-blue" />
                        </div>

                        {/* 10. Aide et documentation */}
                        <div className="group relative">
                            <button className="p-2 text-text-secondary hover:text-slate-950 transition-colors">
                                <HelpCircle className="w-5 h-5" />
                            </button>
                            <div className="absolute top-10 right-0 w-64 p-4 text-xs bg-white border border-slate-950/10 rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all shadow-xl z-50 text-slate-950">
                                L'IA utilise ces données pour générer un profil aligné avec nos algorithmes de matching. Vos réponses restent modifiables à tout moment.
                            </div>
                        </div>
                    </div>

                    <h2 className="text-3xl font-black tracking-tight uppercase mb-4 relative z-10">Création Profil IA</h2>
                    <p className="text-text-secondary text-sm font-medium leading-relaxed mb-6 relative z-10">
                        Génère ton profil dynamiquement en discutant avec moi. Plus tu donnes de détails, plus les recommandations sont précises.
                    </p>

                    {/* 1. Visibilité du statut du système : Progress Bar */}
                    <div className="mb-8 relative z-10">
                        <div className="flex justify-between text-xs font-black uppercase tracking-widest text-text-secondary mb-2">
                            <span>Complétion</span>
                            <span className="text-accent-blue">{progress}%</span>
                        </div>
                        <div className="h-2 w-full bg-slate-950/5 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-accent-blue to-accent-purple"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.5 }}
                            />
                        </div>
                    </div>

                    {/* Live Data Summary (8. Esthétisme et design minimaliste) */}
                    <div className="space-y-3 pt-6 border-t border-slate-950/10 relative z-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-text-secondary mb-4 flex items-center gap-2">
                            <Database className="w-3 h-3" /> Données extraites
                        </h3>

                        <div className="grid gap-3">
                            <DataRow icon={<User className="w-4 h-4" />} label="Identité" value={collectedData.name} />
                            <DataRow icon={<Briefcase className="w-4 h-4" />} label="Rôle ciblé" value={collectedData.role} />
                            <DataRow icon={<StarIcon className="w-4 h-4" />} label="Expérience Phare" value={collectedData.experience} isMarkdown />
                            <DataRow icon={<LinkIcon className="w-4 h-4" />} label="Portfolio / Liens" value={collectedData.links} />
                            <DataRow icon={<Code2 className="w-4 h-4" />} label="Outils & Technos" value={collectedData.skills} />
                        </div>
                    </div>

                    {/* Status indicator */}
                    <div className="mt-8 relative z-10">
                        <div className="flex items-center justify-between px-4 py-3 bg-white/50 rounded-2xl border border-slate-950/5 backdrop-blur-md">
                            <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-accent-blue">
                                <span className={cn("w-2 h-2 rounded-full", currentStepId !== "FINISH" ? "bg-accent-blue animate-pulse" : "bg-success")} />
                                <span>{currentStepId === "FINISH" ? "Profil Prêt" : "Analyse en cours..."}</span>
                            </div>
                            {currentStepId === "FINISH" && <CheckCircle2 className="w-5 h-5 text-success" />}
                        </div>
                    </div>
                </div>
            </div>

            {/* Chat Interface */}
            <div className="flex-1 glass-card rounded-[2.5rem] border border-slate-950/10 flex flex-col h-[85vh] overflow-hidden relative shadow-2xl">
                {/* Header : 4. Cohérence et standards */}
                <div className="p-4 md:p-6 border-b border-slate-950/10 bg-white/80 flex items-center justify-between z-10 backdrop-blur-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center p-[1px] shadow-lg">
                            <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                                <Bot className="w-6 h-6 text-slate-950" />
                            </div>
                        </div>
                        <div>
                            <h3 className="font-black text-lg tracking-tight">Recruteur IA</h3>
                            <p className="text-[10px] text-accent-blue font-black uppercase tracking-widest flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse"></span> Connecté
                            </p>
                        </div>
                    </div>

                    {/* 3. Liberté utilisateur : Bouton de retour */}
                    {history.length > 1 && currentStepId !== "FINISH" && (
                        <button
                            onClick={handleUndo}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950/5 hover:bg-slate-950/10 text-xs font-black uppercase tracking-wider text-text-secondary transition-colors border border-slate-950/10"
                            title="Corriger la réponse précédente"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Corriger</span>
                        </button>
                    )}
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scroll-smooth" style={{ backgroundImage: 'radial-gradient(circle at center, rgba(59, 130, 246, 0.02) 0%, transparent 80%)' }}>
                    <AnimatePresence initial={false}>
                        {messages.map((msg, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 15, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ type: "spring", bounce: 0.3 }}
                                className={`flex gap-3 max-w-[90%] md:max-w-[80%] ${msg.sender === "user" ? "ml-auto flex-row-reverse" : ""}`}
                            >
                                {/* Hide avatars for errors/system messages */}
                                {!msg.isError && (
                                    <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${msg.sender === "bot" ? "bg-white border border-slate-950/10 text-accent-blue" : "bg-accent-blue text-white"}`}>
                                        {msg.sender === "bot" ? <Bot className="w-4 h-4 md:w-5 md:h-5" /> : <User className="w-4 h-4 md:w-5 md:h-5" />}
                                    </div>
                                )}

                                <div className={`space-y-3 ${msg.sender === "user" ? "items-end text-right" : ""}`}>
                                    <div className={`px-5 py-3.5 rounded-3xl text-[14px] font-medium leading-relaxed shadow-sm ${msg.isError
                                        ? "bg-warning/10 border border-warning/20 text-warning text-xs font-bold w-full mx-auto"
                                        : msg.sender === "bot"
                                            ? "bg-white border border-slate-950/10 rounded-tl-sm text-text-primary backdrop-blur-sm"
                                            : "bg-gradient-to-r from-accent-blue to-blue-500 text-white rounded-tr-sm"
                                        }`}>
                                        {msg.isError && <AlertCircle className="w-4 h-4 inline mr-2 -mt-0.5" />}
                                        {msg.text}
                                    </div>

                                    {/* 6. Reconnaissance plutôt que rappel : Options Tiles */}
                                    {msg.options && msg.sender === "bot" && (
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {msg.options.map((opt, i) => (
                                                opt.action === "redirect_dashboard" ? (
                                                    <Link key={i} href="/student/dashboard" className="w-full sm:w-auto">
                                                        <button className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-accent-blue text-white text-sm font-black uppercase tracking-wider hover:bg-blue-500 hover:shadow-lg hover:shadow-accent-blue/20 transition-all flex items-center justify-center gap-2">
                                                            {opt.label} <Send className="w-4 h-4 ml-1" />
                                                        </button>
                                                    </Link>
                                                ) : (
                                                    <button
                                                        key={i}
                                                        onClick={() => handleOptionSelect(opt)}
                                                        className="px-4 py-2.5 rounded-xl border border-slate-950/10 bg-slate-950/5 hover:bg-slate-950/10 hover:border-slate-950/20 transition-all text-[13px] font-bold text-text-primary shadow-sm active:scale-95"
                                                    >
                                                        {opt.label}
                                                    </button>
                                                )
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex gap-3 max-w-[80%]"
                        >
                            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white border border-slate-950/10 text-accent-blue flex items-center justify-center flex-shrink-0">
                                <Bot className="w-4 h-4 md:w-5 md:h-5" />
                            </div>
                            <div className="px-5 py-4 rounded-3xl bg-white border border-slate-950/10 rounded-tl-sm flex gap-1.5 items-center h-[46px]">
                                <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full bg-accent-blue/60" />
                                <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-accent-purple/60" />
                                <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-accent-blue/60" />
                            </div>
                        </motion.div>
                    )}
                    <div ref={messagesEndRef} className="h-4" />
                </div>

                {/* Input Area (7. Flexibilité) */}
                <div className="p-4 md:p-6 border-t border-slate-950/5 bg-white/80 backdrop-blur-xl shrink-0">
                    <form onSubmit={handleInputSubmit} className="relative group">
                        {currentStepId !== "FINISH" && (
                            <div className="absolute -top-6 left-2 flex items-center gap-2 text-[10px] text-text-secondary uppercase tracking-widest font-bold">
                                <span>Entrée pour envoyer</span>
                            </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/10 to-accent-purple/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative glass flex items-center gap-3 p-2 rounded-2xl border border-slate-950/10 bg-white focus-within:border-accent-blue/50 focus-within:bg-white/80 transition-all shadow-inner">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder={currentStepId === "FINISH" ? "Profil généré avec succès." : (step?.placeholder || "Écrivez votre réponse...")}
                                className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-sm font-medium text-slate-950 placeholder:text-text-secondary/50 disabled:opacity-50"
                                disabled={isTyping || currentStepId === "FINISH"}
                                autoFocus
                            />
                            <button
                                type="submit"
                                disabled={!inputValue.trim() || isTyping || currentStepId === "FINISH"}
                                className={cn(
                                    "p-3.5 rounded-xl transition-all flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-accent-blue",
                                    inputValue.trim()
                                        ? "bg-accent-blue text-white shadow-md shadow-accent-blue/20 hover:bg-blue-500 active:scale-95"
                                        : "bg-slate-950/5 text-text-secondary cursor-not-allowed"
                                )}
                            >
                                <Send className="w-4 h-4 ml-0.5" />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

// Small helper component for the sidebar
function DataRow({ icon, label, value, isMarkdown = false }: { icon: React.ReactNode, label: string, value: string, isMarkdown?: boolean }) {
    return (
        <div className="flex flex-col gap-1 p-3 rounded-xl bg-slate-950/[0.02] border border-slate-950/5 group hover:bg-slate-950/5 hover:border-slate-950/10 transition-colors">
            <span className="text-[10px] uppercase font-black tracking-widest text-text-secondary flex items-center gap-2">
                {icon}
                {label}
            </span>
            <div className={cn("text-[13px] font-medium mt-1 transition-all", value ? "text-slate-950" : "text-text-secondary/40 italic")}>
                {value ? (
                    <span className={cn(isMarkdown && "line-clamp-3 text-sm leading-relaxed text-text-secondary group-hover:text-slate-950 transition-colors")}>
                        {value}
                    </span>
                ) : "En attente..."}
            </div>
        </div>
    );
}

function StarIcon(props: any) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>;
}
