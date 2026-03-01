"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Download, Sparkles, ChevronDown, Check, Briefcase, Mail, MapPin, Globe, X } from "lucide-react";
import data from "@/data.json";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function StudentCV() {
    const { jobs } = data;
    const [selectedOffer, setSelectedOffer] = useState(jobs[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [authMethod, setAuthMethod] = useState<string | null>(null);

    // Mock student data
    const [studentInfo, setStudentInfo] = useState({
        name: "Alex Developer",
        title: "Fullstack Engineer",
        email: "alex.dev@github.io",
        location: "Paris, France / Remote",
        website: "alexdev.portfolio",
        about: "Développeur passionné par la création d'expériences utilisateur fluides et performantes. J'adore résoudre des problèmes complexes avec du code élégant.",
        skills: {
            frontend: ["React", "Vue.js", "Tailwind CSS", "Framer Motion", "Next.js"],
            backend: ["Node.js", "Laravel", "PostgreSQL", "Redis"],
            tools: ["Git", "Docker", "Figma", "AWS"]
        },
        experiences: [
            {
                role: "Senior Frontend Developer",
                company: "TechNova",
                duration: "2023 - Présent",
                description: "Refonte complète de l'architecture frontend avec Next.js. Amélioration des performances de 40%."
            },
            {
                role: "Développeur Fullstack",
                company: "StartupX",
                duration: "2021 - 2023",
                description: "Développement d'une API RESTful en Node.js et création d'un dashboard administrateur en Vue.js."
            }
        ]
    });

    useEffect(() => {
        const auth = localStorage.getItem("student_auth");
        setAuthMethod(auth);

        if (auth === "gmail") {
            const profile = localStorage.getItem("chatbot_profile");
            if (profile) {
                const p = JSON.parse(profile);
                setStudentInfo(prev => ({
                    ...prev,
                    name: p.name || prev.name,
                    title: p.title || prev.title,
                    email: p.email || prev.email,
                    about: p.about || prev.about,
                    skills: {
                        ...prev.skills,
                        frontend: p.skills?.frontend || prev.skills.frontend,
                        tools: p.skills?.tools || prev.skills.tools
                    }
                }));
            }
        } else if (auth === "github") {
            const saved = localStorage.getItem("github_profile");
            if (saved) {
                setStudentInfo(JSON.parse(saved));
            }
        }
    }, []);

    // Helper function to check if a skill matches the selected offer's keywords
    const isSkillHighlighted = (skill: string) => {
        return selectedOffer.keywords.some(kw => skill.toLowerCase().includes(kw.toLowerCase()) || kw.toLowerCase().includes(skill.toLowerCase()));
    };

    return (
        <div className="p-8 max-w-5xl mx-auto min-h-screen" role="main">
            {/* Control Bar - "L'effet Waouh" */}
            <div className="sticky top-8 z-50 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 glass p-4 rounded-3xl border border-accent-blue/30 shadow-2xl backdrop-blur-xl">
                <div className="flex flex-col md:flex-row items-center gap-6 w-full md:w-auto">
                    <Link href="/student/dashboard" className="shrink-0 group">
                        <button className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-950/5 border border-slate-950/10 hover:bg-slate-950/10 transition-colors tooltip" aria-label="Retour au Dashboard">
                            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        </button>
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-accent-blue/20 flex items-center justify-center border border-accent-blue/50">
                            <Sparkles className="w-5 h-5 text-accent-blue" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-accent-blue">CV Magique IA</p>
                            <p className="text-sm font-bold">Optimisé pour :</p>
                        </div>
                    </div>

                    <div className="relative flex-1 w-full md:w-64">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="w-full flex items-center justify-between px-6 py-4 md:py-3 rounded-2xl bg-white border border-slate-950/10 hover:border-slate-950/20 text-slate-950 transition-all font-black text-sm shadow-sm"
                        >
                            <span className="truncate">{selectedOffer.title}</span>
                            <ChevronDown className={cn("w-5 h-5 transition-transform ml-2 shrink-0", isDropdownOpen && "rotate-180")} />
                        </button>

                        <AnimatePresence>
                            {isDropdownOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 10 }}
                                    className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl bg-white border border-slate-950/10 shadow-xl z-50 overflow-hidden"
                                >
                                    {jobs.map((job) => (
                                        <button
                                            key={job.id}
                                            onClick={() => { setSelectedOffer(job); setIsDropdownOpen(false); }}
                                            className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-950/5 transition-colors flex items-center justify-between group"
                                        >
                                            <span className={cn("font-bold text-sm truncate pr-4", selectedOffer.id === job.id ? "text-accent-blue" : "text-text-primary")}>
                                                {job.title}
                                            </span>
                                            {selectedOffer.id === job.id && <Check className="w-4 h-4 text-accent-blue shrink-0" />}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="relative flex-1 w-full">
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="w-full flex items-center justify-between px-6 py-4 rounded-2xl bg-white border border-slate-950/10 hover:border-slate-950/20 text-slate-950 transition-all font-black shadow-sm"
                    >
                        <span>{selectedOffer.title}</span>
                        <ChevronDown className={cn("w-5 h-5 transition-transform", isDropdownOpen && "rotate-180")} />
                    </button>

                    <AnimatePresence>
                        {isDropdownOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute top-full left-0 right-0 mt-2 p-2 rounded-2xl bg-white border border-slate-950/10 shadow-xl z-50 overflow-hidden"
                            >
                                {jobs.map((job) => (
                                    <button
                                        key={job.id}
                                        onClick={() => { setSelectedOffer(job); setIsDropdownOpen(false); }}
                                        className="w-full text-left px-4 py-3 rounded-xl hover:bg-slate-950/5 transition-colors flex items-center justify-between group"
                                    >
                                        <span className={cn("font-bold text-sm", selectedOffer.id === job.id ? "text-accent-blue" : "text-text-primary")}>
                                            {job.title}
                                        </span>
                                        {selectedOffer.id === job.id && <Check className="w-4 h-4 text-accent-blue" />}
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-4 md:px-6 rounded-2xl bg-slate-950/5 border border-slate-950/10 hover:bg-slate-950/10 transition-colors flex items-center gap-2 text-xs font-black uppercase tracking-widest"
                    >
                        <span>Modifier</span>
                    </button>
                    <button
                        onClick={() => {
                            if (authMethod === "github") {
                                localStorage.setItem("github_profile", JSON.stringify(studentInfo));
                            } else {
                                localStorage.setItem("chatbot_profile", JSON.stringify({ ...studentInfo, email: studentInfo.email, skills: studentInfo.skills }));
                            }
                            alert("Profil CV validé et sauvegardé avec succès !");
                        }}
                        className="px-6 py-4 rounded-2xl bg-white text-slate-950 font-black uppercase tracking-widest text-xs hover:bg-neutral-200 transition-colors flex items-center gap-2"
                    >
                        <Check className="w-4 h-4" /> Valider mon CV
                    </button>
                </div>
            </div>

            {/* Resume Content */}
            <motion.div
                layout
                className="glass-card p-10 md:p-16 rounded-[3rem] border border-slate-950/5 relative overflow-hidden bg-white"
            >
                {/* Visual Flair */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-accent-blue/5 rounded-full blur-[100px] pointer-events-none" />

                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-8 border-b border-slate-950/10 pb-12">
                    <div className="space-y-4">
                        <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase text-slate-950">{studentInfo.name}</h1>
                        <h2 className="text-2xl text-accent-blue font-black tracking-tight">{studentInfo.title}</h2>
                        <p className="text-text-secondary max-w-xl text-lg leading-relaxed">{studentInfo.about}</p>
                    </div>
                    <div className="space-y-3 shrink-0">
                        <div className="flex items-center gap-3 text-sm font-bold text-text-secondary">
                            <Mail className="w-4 h-4" /> {studentInfo.email}
                        </div>
                        <div className="flex items-center gap-3 text-sm font-bold text-text-secondary">
                            <MapPin className="w-4 h-4" /> {studentInfo.location}
                        </div>
                        <div className="flex items-center gap-3 text-sm font-bold text-text-secondary">
                            <Globe className="w-4 h-4" /> {studentInfo.website}
                        </div>
                        <div className="flex items-center gap-3 text-sm font-bold text-text-secondary mt-4">
                            <a href="#" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950/5 border border-slate-950/10 hover:bg-slate-950/10 text-slate-950 transition-colors">
                                <Github className="w-4 h-4" /> GitHub Profil
                            </a>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 pt-12">
                    {/* Left Column: Skills */}
                    <div className="space-y-12">
                        <div>
                            <h3 className="text-xl font-black uppercase tracking-widest mb-6 flex items-center gap-2 text-slate-950">
                                <Code2 className="w-5 h-5 text-accent-blue" /> Compétences
                            </h3>

                            {/* Frontend Skills */}
                            <div className="mb-8">
                                <h4 className="text-xs font-black uppercase tracking-widest text-text-secondary mb-4">Frontend</h4>
                                <div className="flex flex-wrap gap-2">
                                    <AnimatePresence mode="popLayout">
                                        {studentInfo.skills.frontend.map(skill => (
                                            <motion.span
                                                layout
                                                key={skill}
                                                initial={{ scale: 0.8, opacity: 0 }}
                                                animate={{
                                                    scale: 1,
                                                    opacity: 1,
                                                    backgroundColor: isSkillHighlighted(skill) ? "rgba(59, 130, 246, 0.1)" : "transparent",
                                                    borderColor: isSkillHighlighted(skill) ? "rgba(59, 130, 246, 0.3)" : "rgba(0, 0, 0, 0.1)",
                                                    color: isSkillHighlighted(skill) ? "#2563EB" : "#52525b"
                                                }}
                                                transition={{ duration: 0.3 }}
                                                className="px-3 py-1.5 rounded-lg border text-sm font-bold transition-colors shadow-sm"
                                            >
                                                {skill}
                                                {isSkillHighlighted(skill) && <Sparkles className="inline-block w-3 h-3 ml-1.5 text-accent-blue" />}
                                            </motion.span>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Backend Skills */}
                            <div className="mb-8">
                                <h4 className="text-xs font-black uppercase tracking-widest text-text-secondary mb-4">Backend</h4>
                                <div className="flex flex-wrap gap-2">
                                    <AnimatePresence mode="popLayout">
                                        {studentInfo.skills.backend.map(skill => (
                                            <motion.span
                                                layout
                                                key={skill}
                                                animate={{
                                                    backgroundColor: isSkillHighlighted(skill) ? "rgba(168, 85, 247, 0.1)" : "transparent",
                                                    borderColor: isSkillHighlighted(skill) ? "rgba(168, 85, 247, 0.3)" : "rgba(0, 0, 0, 0.1)",
                                                    color: isSkillHighlighted(skill) ? "#9333ea" : "#52525b"
                                                }}
                                                transition={{ duration: 0.3 }}
                                                className="px-3 py-1.5 rounded-lg border text-sm font-bold transition-colors shadow-sm"
                                            >
                                                {skill}
                                                {isSkillHighlighted(skill) && <Sparkles className="inline-block w-3 h-3 ml-1.5 text-accent-purple" />}
                                            </motion.span>
                                        ))}
                                    </AnimatePresence>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Experience */}
                    <div className="md:col-span-2 space-y-12">
                        <div>
                            <h3 className="text-xl font-black uppercase tracking-widest mb-8 flex items-center gap-2 text-slate-950">
                                <Briefcase className="w-5 h-5 text-accent-blue" /> Expérience
                            </h3>

                            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-950/10 before:to-transparent">
                                {studentInfo.experiences.map((exp, i) => (
                                    <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                        <div className="flex items-center justify-center w-5 h-5 rounded-full border border-slate-950/20 bg-white z-10 text-slate-950 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                                            <div className="w-2 h-2 rounded-full bg-accent-blue"></div>
                                        </div>
                                        <div className="w-[calc(100%-2rem)] md:w-[calc(50%-1.5rem)] glass-card p-6 rounded-2xl border border-slate-950/10">
                                            <div className="flex items-center justify-between mb-2">
                                                <h4 className="font-black text-lg text-slate-950">{exp.role}</h4>
                                                <span className="text-[10px] font-black uppercase tracking-widest text-text-secondary bg-slate-950/5 px-2 py-1 rounded-md">{exp.duration}</span>
                                            </div>
                                            <p className="text-accent-blue font-bold text-sm mb-4">{exp.company}</p>
                                            <p className="text-text-secondary text-sm leading-relaxed">{exp.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Sidebar Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[60] bg-white/80 backdrop-blur-sm"
                            onClick={() => setIsSidebarOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
                            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white border-l border-slate-950/10 z-[70] overflow-y-auto p-6 shadow-2xl flex flex-col text-slate-950"
                        >
                            <div className="flex justify-between items-center mb-8 shrink-0">
                                <h3 className="text-xl font-black uppercase tracking-tight text-slate-950">Modifier mon profil</h3>
                                <button onClick={() => setIsSidebarOpen(false)} className="p-2 bg-slate-950/5 rounded-full hover:bg-slate-950/10 text-slate-950 transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <div className="space-y-6 flex-1 overflow-y-auto pb-24 pr-2">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-text-secondary uppercase">Nom Complet</label>
                                    <input type="text" value={studentInfo.name} onChange={e => setStudentInfo({ ...studentInfo, name: e.target.value })} className="w-full bg-white border border-slate-950/10 rounded-xl px-4 py-3 text-sm focus:border-accent-blue/50 outline-none transition-colors text-slate-950" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-text-secondary uppercase">Titre</label>
                                    <input type="text" value={studentInfo.title} onChange={e => setStudentInfo({ ...studentInfo, title: e.target.value })} className="w-full bg-white border border-slate-950/10 rounded-xl px-4 py-3 text-sm focus:border-accent-blue/50 outline-none transition-colors text-slate-950" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-text-secondary uppercase">À propos</label>
                                    <textarea value={studentInfo.about} onChange={e => setStudentInfo({ ...studentInfo, about: e.target.value })} rows={4} className="w-full bg-white border border-slate-950/10 rounded-xl px-4 py-3 text-sm focus:border-accent-blue/50 outline-none transition-colors resize-none text-slate-950" />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-text-secondary uppercase block">Compétences Frontend (séparées par des virgules)</label>
                                    <input type="text" value={studentInfo.skills.frontend.join(", ")} onChange={e => setStudentInfo({ ...studentInfo, skills: { ...studentInfo.skills, frontend: e.target.value.split(",").map(s => s.trim()) } })} className="w-full bg-white border border-slate-950/10 rounded-xl px-4 py-3 text-sm focus:border-accent-blue/50 outline-none transition-colors text-slate-950" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-text-secondary uppercase block">Compétences Backend</label>
                                    <input type="text" value={studentInfo.skills.backend.join(", ")} onChange={e => setStudentInfo({ ...studentInfo, skills: { ...studentInfo.skills, backend: e.target.value.split(",").map(s => s.trim()) } })} className="w-full bg-white border border-slate-950/10 rounded-xl px-4 py-3 text-sm focus:border-accent-blue/50 outline-none transition-colors text-slate-950" />
                                </div>
                            </div>

                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-slate-950/10 shrink-0">
                                <button onClick={() => setIsSidebarOpen(false)} className="w-full py-4 rounded-xl btn-premium bg-slate-950 text-white font-black uppercase tracking-widest text-xs hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 shadow-xl shadow-slate-950/20">
                                    <Check className="w-4 h-4" /> Fermer et Appliquer
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}

// Quick component for the icon since Code2 is not imported at the top
function Code2(props: any) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>;
}
