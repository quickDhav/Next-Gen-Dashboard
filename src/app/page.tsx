import { createClient } from "@/lib/supabase/server";
import { BentoGrid } from "@/components/BentoGrid";
import { HeroTile } from "@/components/HeroTile";
import { ActivityTile } from "@/components/ActivityTile";
import { CourseTile } from "@/components/CourseTile";
import { Suspense } from "react";

// The main page is a Server Component
export default async function DashboardPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <h2 className="text-2xl font-bold text-white mb-2">Supabase Not Configured</h2>
        <p className="text-zinc-400 max-w-md">
          Please add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to your .env.local file.
        </p>
      </div>
    );
  }

  const supabase = await createClient();

  // Fetch courses from Supabase
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase fetch error:", error);
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <h2 className="text-2xl font-bold text-white mb-2">Failed to fetch data</h2>
        <p className="text-zinc-400 max-w-md">
          {error.message}
        </p>
      </div>
    );
  }

  return (
    <BentoGrid>
      <HeroTile />
      
      {/* Map through dynamic courses fetched from Supabase */}
      {courses?.map((course) => (
        <CourseTile
          key={course.id}
          title={course.title}
          progress={course.progress}
          iconName={course.icon_name}
        />
      ))}

      <ActivityTile />
    </BentoGrid>
  );
}
