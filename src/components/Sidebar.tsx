"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard,
    PlusCircle,
    Users,
    MessageSquare,
    ShieldCheck,
    LogOut,
    ChevronLeft,
    ChevronRight,
    RefreshCcw,
    Settings
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { PortalTransition } from "./PortalTransition";

const navItems = [
    { name: "Dashboard", href: "/company", icon: LayoutDashboard },
    { name: "Nouvelle Offre", href: "/company/create-job", icon: PlusCircle },
    { name: "Candidats", href: "/company/candidates", icon: Users },
    { name: "Messagerie", href: "/company/messages", icon: MessageSquare },
    { name: "Tests Techniques", href: "/company/tests", icon: ShieldCheck },
];

export function Sidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [fontSize, setFontSize] = useState("normal");

    const handleSwitch = () => setIsTransitioning(true);

    const onTransitionComplete = () => {
        setIsTransitioning(false);
        router.push("/student");
    };

    const toggleFontSize = () => {
        const next = fontSize === "normal" ? "large" : "normal";
        setFontSize(next);
        document.documentElement.style.fontSize = next === "large" ? "115%" : "100%";
    };

    return (
        <>
            <PortalTransition isTransitioning={isTransitioning} onComplete={onTransitionComplete} />

            <motion.div
                initial={false}
                animate={{ width: isCollapsed ? 80 : 256 }}
                className="flex flex-col h-screen bg-white border-r border-slate-200 sticky top-0 z-[100] transition-all duration-300 shadow-[1px_0_2px_rgba(0,0,0,0.02)]"
                role="navigation"
                aria-label="Navigation principale"
            >
                {/* Collapse Toggle */}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="absolute -right-3 top-12 w-6 h-6 bg-accent rounded-full flex items-center justify-center text-white shadow-md z-[110] outline-none focus-visible:ring-4 focus-visible:ring-focus"
                    aria-label={isCollapsed ? "Développer la barre latérale" : "Réduire la barre latérale"}
                >
                    {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>

                {/* Logo Section */}
                <div className="p-8 overflow-hidden whitespace-nowrap">
                    <AnimatePresence mode="wait">
                        {!isCollapsed ? (
                            <motion.div
                                key="full"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <img src="/logo.png" alt="Skillbirdger" className="h-8 object-contain" />
                                <p className="text-[9px] text-slate-500 mt-1 uppercase tracking-widest font-black flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
                                    Employer Space
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="mini"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.2 }}
                                className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center text-white font-black"
                            >
                                I
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Main Nav */}
                <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto no-scrollbar">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative outline-none focus-visible:ring-2 focus-visible:ring-focus",
                                    isActive
                                        ? "bg-blue-50 text-accent font-semibold"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium"
                                )}
                                aria-current={isActive ? "page" : undefined}
                                title={isCollapsed ? item.name : undefined}
                            >
                                <item.icon className={cn("w-5 h-5 shrink-0", isActive ? "text-accent" : "text-slate-400 group-hover:text-slate-600")} />
                                {!isCollapsed && (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-sm tracking-tight whitespace-nowrap"
                                    >
                                        {item.name}
                                    </motion.span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer Section */}
                <div className="p-4 mt-auto space-y-2 border-t border-slate-100">
                    {!isCollapsed && (
                        <button
                            onClick={toggleFontSize}
                            className="flex items-center justify-between gap-3 px-4 py-2.5 w-full text-slate-500 bg-slate-50 hover:bg-slate-100 rounded-lg transition-all font-semibold text-[11px] border border-slate-200 outline-none focus-visible:ring-2 focus-visible:ring-focus"
                        >
                            <span className="flex items-center gap-2">
                                <Settings className="w-4 h-4" />
                                Accessibility
                            </span>
                            <span className="bg-white border border-slate-200 px-1.5 py-0.5 rounded text-[8px] uppercase">{fontSize}</span>
                        </button>
                    )}

                    <button
                        onClick={handleSwitch}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3 w-full rounded-lg transition-all duration-200 border border-blue-200 outline-none focus-visible:ring-2 focus-visible:ring-focus",
                            isCollapsed ? "justify-center" : "text-accent hover:bg-blue-50 font-semibold text-[11px] uppercase tracking-widest bg-blue-50/30"
                        )}
                        title={isCollapsed ? "Switch to Student Space" : undefined}
                    >
                        <RefreshCcw className="w-4 h-4" />
                        {!isCollapsed && <span>Portail Étudiant</span>}
                    </button>

                    <button
                        className={cn(
                            "flex items-center gap-3 px-4 py-3 w-full transition-colors group outline-none focus-visible:ring-2 focus-visible:ring-focus",
                            isCollapsed ? "justify-center" : "text-slate-500 hover:text-error font-semibold text-[11px] uppercase tracking-widest"
                        )}
                        title={isCollapsed ? "Déconnexion" : undefined}
                    >
                        <LogOut className="w-4 h-4 transition-transform" />
                        {!isCollapsed && <span>Déconnexion</span>}
                    </button>
                </div>
            </motion.div>
        </>
    );
}
