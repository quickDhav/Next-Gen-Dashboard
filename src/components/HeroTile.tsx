"use client";

import { motion, Variants } from "framer-motion";
import { Flame, Sparkles } from "lucide-react";

// animation config for the stagger effect from BentoGrid parent
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export function HeroTile() {
  // get today's date in a nice format for the greeting
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.article 
      variants={fadeUp}
      className="col-span-1 md:col-span-2 lg:col-span-3 rounded-3xl p-8 md:p-10 relative overflow-hidden group glass-card min-h-[220px]"
      whileHover={{ scale: 1.005 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* gradient bg layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/15 via-purple-600/10 to-pink-600/5 opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-indigo-500/15 rounded-full blur-[80px] group-hover:bg-indigo-400/25 transition-all duration-700" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-500/10 rounded-full blur-[60px] group-hover:bg-purple-400/15 transition-all duration-700" />
      
      <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end h-full gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <p className="text-zinc-400 text-sm font-medium tracking-wide uppercase">{today}</p>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Welcome back, <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Dhavika
            </span>
          </h1>
          <p className="mt-4 text-zinc-400 max-w-md leading-relaxed">
            You&apos;re making great progress. Continue your journey and unlock new milestones today.
          </p>
        </div>

        {/* streak counter card */}
        <div className="flex items-center gap-4 bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl shadow-orange-500/5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500/30 to-red-500/20 flex items-center justify-center border border-orange-500/20">
            <Flame className="w-7 h-7 text-orange-400" />
          </div>
          <div>
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Daily Streak</p>
            <p className="text-3xl font-bold text-white flex items-baseline gap-1.5 mt-0.5">
              14 <span className="text-sm font-medium text-zinc-500">days</span>
            </p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
