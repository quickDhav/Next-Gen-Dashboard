import { createClient } from "@/lib/supabase/server";
import { CourseTile } from "@/components/CourseTile";
import { BentoGrid } from "@/components/BentoGrid";

export default async function CoursesPage() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <h2 className="text-2xl font-bold text-white mb-2">Supabase Not Configured</h2>
        <p className="text-zinc-400 max-w-md">Please add your Supabase credentials.</p>
      </div>
    );
  }

  const supabase = await createClient();
  const { data: courses, error } = await supabase
    .from("courses")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
        <h2 className="text-2xl font-bold text-white mb-2">Failed to fetch courses</h2>
        <p className="text-zinc-400 max-w-md">{error.message}</p>
      </div>
    );
  }

  return (
    <section>
      <h1 className="text-3xl font-bold text-white mb-2">Your Courses</h1>
      <p className="text-zinc-400 mb-8">Track your progress across all enrolled courses.</p>
      <BentoGrid>
        {courses?.map((course) => (
          <CourseTile
            key={course.id}
            title={course.title}
            progress={course.progress}
            iconName={course.icon_name}
          />
        ))}
      </BentoGrid>
    </section>
  );
}
