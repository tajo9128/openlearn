import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { slugForLesson } from '@/lib/learning/lesson-slug';

const BASE = 'https://learn.biodockify.com';

type LessonRow = { id: string; title: string; content: string | null; course_id: string };

const HEADERS = () => ({
  apikey: process.env.SUPABASE_ANON_KEY || '',
  Authorization: `Bearer ${process.env.SUPABASE_ANON_KEY || ''}`,
});

async function lessonMeta(lessonId: string): Promise<LessonRow | null> {
  try {
    const res = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/learning_lessons?id=eq.${lessonId}&select=id,title,content,course_id`,
      { headers: HEADERS(), next: { revalidate: 3600 } },
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as LessonRow[];
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

/** Trim a description string to <= `max` chars on a word boundary. */
function clampDesc(s: string, max = 150): string {
  const t = s.replace(/\s+/g, ' ').trim();
  return t.length <= max ? t : `${t.slice(0, max).replace(/\s+\S*$/, '').trim()}`;
}

function stripTags(html: string): string {
  return html
    .replace(/<(style|script)[\s\S]*?<\/\1>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Metadata for the interactive lesson player route. The player is the
 * functional version of the SEO topic page — canonical points there so the
 * two URLs consolidate instead of duplicating.
 */
export async function generateMetadata({ params }: { params: Promise<{ id: string; lessonId: string }> }): Promise<Metadata> {
  const { lessonId } = await params;
  const lesson = await lessonMeta(lessonId);
  if (!lesson) {
    return { title: 'Lesson' };
  }
  // Root template appends "| BioDockify" (13 chars) — keep full title <= ~65 chars.
  const title =
    lesson.title.length > 52
      ? lesson.title.slice(0, 52).replace(/\s+\S*$/, '').replace(/[\s&,:;—|-]+$/, '').trim()
      : lesson.title;
  const contentDesc = stripTags(lesson.content || '');
  const description =
    contentDesc.length >= 70
      ? clampDesc(contentDesc)
      : clampDesc(`Watch the "${lesson.title}" AI-narrated video lesson free on BioDockify Learn.`);
  return {
    title,
    description,
    alternates: { canonical: `${BASE}/learn/${slugForLesson(lesson.title, lesson.id)}` },
    robots: { index: true, follow: true },
  };
}

export default async function LessonPlayerLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string; lessonId: string }>;
}) {
  // A lesson player URL for a lesson that no longer exists must 404
  // (stale URLs from crawls/old links), not render an empty shell.
  const { lessonId } = await params;
  const lesson = await lessonMeta(lessonId);
  if (!lesson) notFound();
  return <>{children}</>;
}
