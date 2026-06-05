"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Home, BookOpen, BarChart2, Settings, User, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", id: "home", href: "/" },
  { icon: BookOpen, label: "Courses", id: "courses", href: "/courses" },
  { icon: BarChart2, label: "Analytics", id: "analytics", href: "/analytics" },
  { icon: User, label: "Profile", id: "profile", href: "/profile" },
  { icon: Settings, label: "Settings", id: "settings", href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex flex-col h-full w-20 lg:w-64 border-r border-white/[0.04] bg-[#080808]/90 backdrop-blur-xl p-4 flex-shrink-0 z-10 transition-all duration-300">
      {/* Logo */}
      <Link href="/" className="flex items-center justify-center lg:justify-start mb-10 mt-4 px-2 group">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow duration-300">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <span className="ml-3 font-bold text-xl tracking-tight hidden lg:block bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
          Nexus
        </span>
      </Link>

      {/* Nav Items */}
      <div className="flex flex-col gap-1.5 flex-grow">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "relative flex items-center p-3 rounded-xl transition-colors duration-200 group/item w-full",
                isActive ? "text-white" : "text-zinc-500 hover:text-zinc-200"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav-bg"
                  className="absolute inset-0 bg-white/[0.08] rounded-xl border border-white/[0.06]"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30,
                  }}
                />
              )}
              <div className="relative z-10 flex items-center w-full justify-center lg:justify-start">
                <Icon className={cn(
                  "w-[18px] h-[18px] transition-colors duration-200",
                  isActive ? "text-indigo-400" : "text-zinc-500 group-hover/item:text-zinc-300"
                )} />
                <span className="ml-3 text-[13px] font-medium hidden lg:block">
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
      
      {/* User profile footer */}
      <div className="mt-auto">
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-2 lg:p-3 flex items-center justify-center lg:justify-start gap-3 hover:bg-white/[0.06] transition-colors cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shrink-0 flex items-center justify-center text-xs font-bold text-white">
            D
          </div>
          <div className="hidden lg:block overflow-hidden">
            <p className="text-sm font-medium text-white truncate">Dhavika</p>
            <p className="text-[11px] text-zinc-500 truncate">Pro Plan</p>
          </div>
        </div>
      </div>
    </nav>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#080808]/95 backdrop-blur-xl border-t border-white/[0.04] px-2 py-2 safe-area-pb">
      <div className="flex items-center justify-around">
        {navItems.slice(0, 4).map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "relative flex flex-col items-center gap-1 p-2 rounded-xl transition-colors",
                isActive ? "text-indigo-400" : "text-zinc-500"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-bg"
                  className="absolute inset-0 bg-indigo-500/10 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <Icon className="w-5 h-5 relative z-10" />
              <span className="text-[10px] font-medium relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
