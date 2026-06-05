"use client";

import { motion, Variants } from "framer-motion";
import { Activity } from "lucide-react";
import { useMemo } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function ActivityTile() {
  // build a fake contribution grid - using useMemo so the values
  // dont regenerate on every render and cause visual flicker
  const grid = useMemo(() => {
    return days.map((day) =>
      Array.from({ length: 5 }, (_, row) => {
        // simple deterministic "random" based on the day char code + row
        const val = (day.charCodeAt(0) * (row + 1) * 7) % 100;
        return val / 100;
      })
    );
  }, []);

  return (
    <motion.article 
      variants={fadeUp}
      className="col-span-1 md:col-span-2 lg:col-span-2 rounded-3xl p-6 md:p-8 relative overflow-hidden group glass-card flex flex-col min-h-[240px]"
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* bg glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/10 via-transparent to-purple-900/10 opacity-60 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-indigo-500/10 rounded-full blur-[60px]" />
      
      <header className="relative z-10 mb-6 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 border border-indigo-500/20 flex items-center justify-center">
            <Activity className="w-4 h-4 text-indigo-400" />
          </div>
          Activity
        </h3>
        <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider">This Week</span>
      </header>

      <div className="relative z-10 flex-grow flex items-center justify-center">
        <div className="flex gap-2">
          {grid.map((column, colIdx) => (
            <div key={days[colIdx]} className="flex flex-col items-center gap-2">
              {column.map((intensity, rowIdx) => {
                // map intensity to a color class
                let cellColor = "bg-white/5";
                if (intensity > 0.7) cellColor = "bg-indigo-400";
                else if (intensity > 0.4) cellColor = "bg-indigo-500/70";
                else if (intensity > 0.2) cellColor = "bg-indigo-600/40";

                return (
                  <motion.div
                    key={`${colIdx}-${rowIdx}`}
                    className={`w-6 h-6 md:w-8 md:h-8 rounded-lg ${cellColor}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      delay: colIdx * 0.06 + rowIdx * 0.04,
                    }}
                  />
                );
              })}
              <span className="text-[10px] text-zinc-600 font-medium mt-1">{days[colIdx]}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
