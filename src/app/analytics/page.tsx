"use client";

import { motion, Variants } from "framer-motion";
import { BarChart2, TrendingUp, Clock, Target } from "lucide-react";

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const stats = [
  { label: "Total Hours", value: "128", icon: Clock, color: "from-blue-500/20 to-blue-600/5" },
  { label: "Courses Completed", value: "7", icon: Target, color: "from-green-500/20 to-green-600/5" },
  { label: "Current Streak", value: "14 days", icon: TrendingUp, color: "from-orange-500/20 to-orange-600/5" },
  { label: "Avg. Score", value: "92%", icon: BarChart2, color: "from-purple-500/20 to-purple-600/5" },
];

export default function AnalyticsPage() {
  return (
    <section>
      <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
      <p className="text-zinc-400 mb-8">Your learning performance at a glance.</p>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="glass-card rounded-3xl p-6 relative overflow-hidden group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-zinc-300" />
                </div>
                <p className="text-sm text-zinc-400 font-medium">{stat.label}</p>
                <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 300, damping: 24 }}
        className="mt-8 glass-card rounded-3xl p-8"
      >
        <h2 className="text-xl font-semibold text-white mb-6">Weekly Activity</h2>
        <div className="flex items-end gap-3 h-48">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
            const heights = [60, 85, 45, 90, 70, 30, 55];
            return (
              <div key={day} className="flex-1 flex flex-col items-center gap-2">
                <motion.div
                  className="w-full bg-gradient-to-t from-indigo-500 to-purple-500 rounded-xl"
                  initial={{ height: 0 }}
                  animate={{ height: `${heights[i]}%` }}
                  transition={{ delay: 0.6 + i * 0.08, duration: 0.6, ease: "easeOut" }}
                />
                <span className="text-xs text-zinc-500 font-medium">{day}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
