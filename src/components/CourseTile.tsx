"use client";

import { motion, Variants } from "framer-motion";
import * as LucideIcons from "lucide-react";
import { useEffect, useState } from "react";

// course data shape from supabase
type CourseTileProps = {
  title: string;
  progress: number;
  iconName: string;
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

// each card gets a slightly different gradient so they don't all look the same
const cardGradients = [
  "from-blue-500/15 to-cyan-500/5",
  "from-emerald-500/15 to-teal-500/5",
  "from-violet-500/15 to-fuchsia-500/5",
  "from-rose-500/15 to-orange-500/5",
];

export function CourseTile({ title, progress, iconName }: CourseTileProps) {
  const [currentProgress, setCurrentProgress] = useState(0);

  // capitalize first letter to match lucide component name format
  const iconKey = iconName.charAt(0).toUpperCase() + iconName.slice(1);
  // @ts-ignore - accessing lucide icons dynamically by string key
  const Icon = LucideIcons[iconKey] || LucideIcons.BookOpen;

  // pick a gradient based on the title so its consistent across refreshes
  const gradientIndex = title.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) % cardGradients.length;

  useEffect(() => {
    // slight delay so the progress bar animation plays after the card fades in
    const timeout = setTimeout(() => setCurrentProgress(progress), 500);
    return () => clearTimeout(timeout);
  }, [progress]);

  // color code the progress bar based on completion
  let barColor = "from-amber-400 to-orange-500"; // low progress
  if (progress >= 75) barColor = "from-emerald-400 to-green-500";
  else if (progress >= 40) barColor = "from-indigo-400 to-purple-500";

  // little helper text under the title
  let statusText = "Just started";
  if (progress >= 75) statusText = "Almost done!";
  else if (progress >= 40) statusText = "Keep going!";

  return (
    <motion.article 
      variants={fadeUp}
      className="col-span-1 rounded-3xl p-6 relative overflow-hidden group glass-card flex flex-col justify-between min-h-[200px]"
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* hover gradient reveal */}
      <div className={`absolute inset-0 bg-gradient-to-br ${cardGradients[gradientIndex]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      {/* glow border on hover */}
      <div className="absolute inset-0 rounded-3xl border border-white/0 group-hover:border-white/10 group-hover:shadow-[0_0_30px_-10px_rgba(99,102,241,0.2)] transition-all duration-500" />
      
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:bg-indigo-500/20 group-hover:border-indigo-500/30 transition-all duration-400">
          <Icon className="w-6 h-6 text-zinc-300 group-hover:text-indigo-400 transition-colors duration-400" />
        </div>
        <h3 className="text-base font-semibold text-white mb-1 line-clamp-2 leading-snug">{title}</h3>
        <p className="text-xs text-zinc-500">{statusText}</p>
      </div>
      
      {/* progress bar section */}
      <div className="relative z-10 mt-5">
        <div className="flex justify-between items-end mb-2.5">
          <span className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Progress</span>
          <span className="text-sm font-bold text-white tabular-nums">{currentProgress}%</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r ${barColor} rounded-full`}
            initial={{ width: "0%" }}
            animate={{ width: `${currentProgress}%` }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          />
        </div>
      </div>
    </motion.article>
  );
}
