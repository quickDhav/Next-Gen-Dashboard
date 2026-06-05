import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar, MobileNav } from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus | Next-Gen Learning",
  description: "Futuristic learning dashboard powered by Next.js and Supabase.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased h-screen w-screen overflow-hidden flex bg-[#050505] text-white`}
      >
        <Sidebar />
        <main className="flex-1 h-full overflow-y-auto overflow-x-hidden relative">
          {/* Ambient background glow */}
          <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/[0.07] rounded-full blur-[120px]" />
            <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-purple-600/[0.05] rounded-full blur-[100px]" />
          </div>
          <div className="relative z-10 p-5 md:p-8 lg:p-10 min-h-full pb-24 md:pb-10">
            {children}
          </div>
        </main>
        <MobileNav />
      </body>
    </html>
  );
}
