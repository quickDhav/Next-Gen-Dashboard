-- Create courses table
CREATE TABLE public.courses (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    progress INTEGER NOT NULL DEFAULT 0,
    icon_name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Seed data
INSERT INTO public.courses (title, progress, icon_name)
VALUES
    ('Advanced React Patterns', 75, 'atom'),
    ('Next.js Server Actions', 32, 'server'),
    ('Framer Motion Mastery', 90, 'zap'),
    ('UI/UX Design Systems', 12, 'palette');
