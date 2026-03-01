"use client";

import { motion } from "framer-motion";
import { Building2, GraduationCap, ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-space-950 font-sans" role="main">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_right,rgba(168,85,247,0.15),transparent_50%)]" />
      </div>

      <div className="max-w-6xl w-full mx-auto px-6 py-12 relative z-10 text-center">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <img src="/logo.png" alt="Skillbirdger" className="h-30 mx-auto mb-6 object-contain drop-shadow-2xl" />

          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6 text-white max-w-4xl mx-auto leading-tight">
            Le Recrutement <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-purple">Skillbirdger 2026</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto font-medium mb-8 leading-relaxed">
            Skillbirdger est la plateforme de recrutement nouvelle génération. Nous connectons les meilleurs talents aux start-ups et entreprises innovantes, en nous appuyant sur la puissance de l'Intelligence Artificielle pour garantir un matching parfait.
          </p>
          <p className="text-sm text-text-secondary max-w-2xl mx-auto font-bold uppercase tracking-widest">
            Choisissez votre interface pour découvrir la plateforme
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Link href="/company" className="group">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass p-10 rounded-[2.5rem] border border-white/10 hover:border-accent-blue/50 transition-all h-full flex flex-col items-center justify-center text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="w-20 h-20 rounded-full bg-accent-blue/10 flex items-center justify-center mb-6 border border-accent-blue/20 group-hover:scale-110 transition-transform">
                <Building2 className="w-10 h-10 text-accent-blue" />
              </div>

              <h2 className="text-2xl font-black uppercase tracking-tight text-black mb-4">Espace Entreprise</h2>
              <p className="text-text-secondary mb-8 text-sm leading-relaxed">
                Gérez vos offres, trouvez les meilleurs talents grâce à l'IA, et organisez vos tests techniques.
              </p>

              <span className="mt-auto px-6 py-3 rounded-xl bg-accent-blue/20 text-accent-blue font-bold uppercase tracking-widest text-xs flex items-center gap-2 group-hover:bg-accent-blue group-hover:text-white transition-colors">
                Accéder <ArrowRight className="w-4 h-4" />
              </span>
            </motion.div>
          </Link>

          <Link href="/student" className="group">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="glass p-10 rounded-[2.5rem] border border-white/10 hover:border-accent-purple/50 transition-all h-full flex flex-col items-center justify-center text-center relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="w-20 h-20 rounded-full bg-accent-purple/10 flex items-center justify-center mb-6 border border-accent-purple/20 group-hover:scale-110 transition-transform">
                <GraduationCap className="w-10 h-10 text-accent-purple" />
              </div>

              <h2 className="text-2xl font-black uppercase tracking-tight text-black mb-4">Espace Étudiant</h2>
              <p className="text-text-secondary mb-8 text-sm leading-relaxed">
                Connectez votre GitHub, générez votre CV dynamique et trouvez l'entreprise idéale.
              </p>

              <span className="mt-auto px-6 py-3 rounded-xl bg-accent-purple/20 text-accent-purple font-bold uppercase tracking-widest text-xs flex items-center gap-2 group-hover:bg-accent-purple group-hover:text-white transition-colors">
                Accéder <ArrowRight className="w-4 h-4" />
              </span>
            </motion.div>
          </Link>
        </div>
      </div>
    </div>
  );
}
