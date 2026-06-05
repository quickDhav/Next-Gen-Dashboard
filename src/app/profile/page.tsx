"use client";

import { motion, Variants } from "framer-motion";
import { User, Mail, MapPin, Calendar, Award, Zap, Flame, GraduationCap, Moon } from "lucide-react";

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const badges = [
  { name: "Fast Learner", icon: Zap, color: "text-yellow-400" },
  { name: "7-Day Streak", icon: Flame, color: "text-orange-400" },
  { name: "First Course", icon: GraduationCap, color: "text-indigo-400" },
  { name: "Night Owl", icon: Moon, color: "text-blue-400" },
];

export default function ProfilePage() {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <h1 className="text-3xl font-bold text-white mb-2">Profile</h1>
      <p className="text-zinc-400 mb-8">Manage your account and preferences.</p>

      <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8 mb-6 flex flex-col md:flex-row items-center gap-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white shrink-0">
          D
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-white">Dhavika</h2>
          <p className="text-zinc-400 mt-1">Full-Stack Developer & Lifelong Learner</p>
          <div className="flex flex-wrap gap-4 mt-4 justify-center md:justify-start">
            <span className="flex items-center gap-1.5 text-sm text-zinc-400"><Mail className="w-4 h-4" /> bikadhavika2007@gmail.com</span>
            <span className="flex items-center gap-1.5 text-sm text-zinc-400"><MapPin className="w-4 h-4" /> India</span>
            <span className="flex items-center gap-1.5 text-sm text-zinc-400"><Calendar className="w-4 h-4" /> Joined Jan 2026</span>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="glass-card rounded-3xl p-8">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-indigo-400" /> Badges Earned
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge) => {
            const BadgeIcon = badge.icon;
            return (
              <div key={badge.name} className="bg-white/5 border border-white/10 rounded-2xl p-5 text-center hover:bg-white/10 transition-colors">
                <BadgeIcon className={`w-7 h-7 mx-auto mb-3 ${badge.color}`} />
                <span className="text-sm font-medium text-zinc-300">{badge.name}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.section>
  );
}
