"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Send, Paperclip, Hash, Users, Bell, PlusCircle, Sparkles, Smile, MoreVertical } from "lucide-react";
import data from "@/data.json";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function MessagesPage() {
    const [inputText, setInputText] = useState("");
    const [isTyping, setIsTyping] = useState(false);

    const channels = [
        { name: "annonces-laravel", active: true, unread: 0 },
        { name: "top-candidate-review", active: false, unread: 3 },
        { name: "aide-technique", active: false, unread: 0 },
    ];

    useEffect(() => {
        if (inputText.length > 0) {
            setIsTyping(true);
            const timer = setTimeout(() => setIsTyping(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [inputText]);

    return (
        <div className="h-[calc(100vh-8rem)] flex gap-8 overflow-hidden relative" role="main">
            {/* Sidebar Canal */}
            <div className="w-80 bg-white rounded-2xl p-6 flex flex-col gap-10 border border-slate-200 shadow-sm">
                <div>
                    <div className="flex justify-between items-center mb-6 px-1">
                        <h2 className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Canaux IA</h2>
                        <button className="p-1 hover:bg-slate-50 rounded transition-colors text-blue-600">
                            <PlusCircle className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="space-y-1">
                        {channels.map(channel => (
                            <div
                                key={channel.name}
                                className={cn(
                                    "flex justify-between items-center px-4 py-2.5 rounded-lg cursor-pointer transition-all group",
                                    channel.active
                                        ? "bg-blue-50 text-blue-700 font-bold border border-blue-100"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent"
                                )}
                            >
                                <div className="flex items-center gap-3">
                                    <Hash className={cn("w-4 h-4", channel.active ? "text-blue-500" : "text-slate-400 group-hover:text-blue-500")} />
                                    <span className="text-[11px] font-semibold tracking-tight">{channel.name}</span>
                                </div>
                                {channel.unread > 0 && (
                                    <span className="bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                                        {channel.unread}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto no-scrollbar">
                    <div className="flex justify-between items-center mb-6 px-1">
                        <h2 className="text-[10px] font-bold uppercase text-slate-500 tracking-widest">Candidats Matchés</h2>
                        <Sparkles className="w-4 h-4 text-amber-500" />
                    </div>
                    <div className="space-y-3">
                        {data.candidates.slice(0, 7).map(c => (
                            <div key={c.id} className="flex items-center gap-3 group cursor-pointer p-1 rounded-xl hover:bg-slate-50 transition-all">
                                <div className="relative">
                                    <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 group-hover:border-blue-300 transition-all flex items-center justify-center text-xs font-bold text-slate-600">
                                        {c.name.charAt(0)}
                                    </div>
                                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white shadow-sm" />
                                </div>
                                <div className="flex-1 overflow-hidden">
                                    <p className="text-[11px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate tracking-tight">{c.name}</p>
                                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Match {c.score}%</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Chat Zone */}
            <div className="flex-1 bg-white rounded-2xl flex flex-col overflow-hidden relative border border-slate-200 shadow-sm">
                <header className="px-8 py-5 border-b border-slate-100 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-20">
                    <div className="flex items-center gap-4">
                        <div className="p-2.5 bg-blue-50 rounded-lg border border-blue-100">
                            <Hash className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                            <h2 className="font-bold text-lg tracking-tight text-slate-900">annonces-laravel</h2>
                            <div className="flex items-center gap-2 mt-0.5">
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">IA Filtering Active</p>
                                <span className="w-0.5 h-0.5 rounded-full bg-slate-200" />
                                <Users className="w-3 h-3 text-slate-300" />
                                <span className="text-[9px] text-slate-400 font-bold">24 participants</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-all">
                            <Bell className="w-5 h-5" />
                        </button>
                        <button className="p-2.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-all">
                            <MoreVertical className="w-5 h-5" />
                        </button>
                    </div>
                </header>

                <div className="flex-1 p-8 overflow-y-auto space-y-10 no-scrollbar bg-slate-50/30">
                    {data.messages.map((msg, i) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="flex gap-5 group"
                        >
                            <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 text-blue-600 flex items-center justify-center font-bold text-base shrink-0 group-hover:border-blue-300 transition-all shadow-sm">
                                {msg.sender.charAt(0)}
                            </div>
                            <div className="space-y-1.5 flex-1">
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-xs tracking-tight text-slate-900">{msg.sender}</span>
                                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">10:42 AM</span>
                                    <div className="hidden group-hover:flex items-center gap-2 ml-auto">
                                        <button className="p-1 hover:bg-slate-100 rounded transition-colors text-slate-400"><Smile className="w-3.5 h-3.5" /></button>
                                        <button className="p-1 hover:bg-slate-100 rounded transition-colors text-slate-400"><MoreVertical className="w-3.5 h-3.5" /></button>
                                    </div>
                                </div>
                                <div className="bg-white p-5 rounded-2xl rounded-tl-none border border-slate-200 max-w-2xl text-sm font-medium leading-relaxed shadow-sm text-slate-700">
                                    {msg.text}
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    <AnimatePresence>
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="flex items-center gap-4 ml-1"
                            >
                                <div className="flex gap-1 p-2 rounded-lg bg-white border border-slate-100 shadow-sm">
                                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 rounded-full bg-blue-600" />
                                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 rounded-full bg-blue-600" />
                                    <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 rounded-full bg-blue-600" />
                                </div>
                                <span className="text-[9px] font-bold uppercase text-slate-400 tracking-widest">L'IA rédige une réponse...</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <div className="p-6 bg-white border-t border-slate-100">
                    <div className="relative group flex items-center gap-4">
                        <button className="p-2.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-all">
                            <PlusCircle className="w-5 h-5" />
                        </button>
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && setInputText("")}
                                placeholder="Écrire un message..."
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 focus:bg-white focus:border-blue-500 transition-all outline-none font-medium text-sm placeholder:text-slate-400 shadow-inner"
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-3 text-slate-400">
                                <Smile className="w-5 h-5 cursor-pointer hover:text-amber-500 transition-colors" />
                                <Paperclip className="w-5 h-5 cursor-pointer hover:text-blue-600 transition-colors" />
                            </div>
                        </div>
                        <button
                            onClick={() => setInputText("")}
                            className={cn(
                                "p-3.5 rounded-xl transition-all shadow-sm",
                                inputText ? "bg-blue-600 text-white shadow-blue-200 scale-105" : "bg-slate-100 text-slate-300 cursor-default"
                            )}
                        >
                            <Send className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
