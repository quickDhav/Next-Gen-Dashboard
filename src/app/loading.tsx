import { Activity } from "lucide-react";

export default function Loading() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl mx-auto animate-pulse">
      {/* Hero Tile Skeleton */}
      <div className="col-span-1 md:col-span-2 lg:col-span-3 rounded-3xl p-8 h-64 bg-zinc-900/50 border border-white/5" />
      
      {/* Activity Tile Skeleton */}
      <div className="col-span-1 md:col-span-2 lg:col-span-2 rounded-3xl p-6 h-48 bg-zinc-900/50 border border-white/5 flex flex-col">
        <div className="flex items-center gap-2 mb-4 opacity-50">
          <Activity className="w-5 h-5 text-indigo-400" />
          <div className="h-5 w-24 bg-zinc-800 rounded" />
        </div>
        <div className="flex-grow bg-zinc-800/50 rounded-xl" />
      </div>

      {/* Course Tile Skeletons */}
      {[1, 2, 3].map((i) => (
        <div key={i} className="col-span-1 rounded-3xl p-6 h-48 bg-zinc-900/50 border border-white/5 flex flex-col justify-between">
          <div className="w-12 h-12 rounded-2xl bg-zinc-800" />
          <div className="space-y-2 mt-4">
            <div className="h-4 w-3/4 bg-zinc-800 rounded" />
            <div className="h-4 w-1/2 bg-zinc-800 rounded" />
          </div>
          <div className="h-2 w-full bg-zinc-800 rounded-full mt-6" />
        </div>
      ))}
    </div>
  );
}
