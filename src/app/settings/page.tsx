"use client";

import { motion, Variants } from "framer-motion";
import { Bell, Moon, Globe, Shield } from "lucide-react";

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const settingsGroups = [
  {
    title: "Appearance",
    icon: Moon,
    items: [
      { label: "Dark Mode", description: "Always enabled for optimal focus", enabled: true },
      { label: "Reduce Animations", description: "Minimize motion effects", enabled: false },
    ],
  },
  {
    title: "Notifications",
    icon: Bell,
    items: [
      { label: "Push Notifications", description: "Get notified about course updates", enabled: true },
      { label: "Email Digest", description: "Weekly summary of your progress", enabled: true },
    ],
  },
  {
    title: "Language & Region",
    icon: Globe,
    items: [
      { label: "Language", description: "English (US)", enabled: true },
      { label: "Timezone", description: "Auto-detect from browser", enabled: true },
    ],
  },
  {
    title: "Privacy",
    icon: Shield,
    items: [
      { label: "Profile Visibility", description: "Allow others to see your profile", enabled: false },
      { label: "Activity Sharing", description: "Share progress with friends", enabled: false },
    ],
  },
];

export default function SettingsPage() {
  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
      <p className="text-zinc-400 mb-8">Customize your learning experience.</p>

      <div className="flex flex-col gap-6">
        {settingsGroups.map((group) => {
          const Icon = group.icon;
          return (
            <motion.div key={group.title} variants={itemVariants} className="glass-card rounded-3xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Icon className="w-5 h-5 text-indigo-400" /> {group.title}
              </h3>
              <div className="flex flex-col divide-y divide-white/5">
                {group.items.map((item) => (
                  <div key={item.label} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                    <div>
                      <p className="text-sm font-medium text-white">{item.label}</p>
                      <p className="text-xs text-zinc-500 mt-0.5">{item.description}</p>
                    </div>
                    <div className={`w-11 h-6 rounded-full relative cursor-pointer transition-colors ${item.enabled ? "bg-indigo-500" : "bg-zinc-700"}`}>
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${item.enabled ? "left-6" : "left-1"}`} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
