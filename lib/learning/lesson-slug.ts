/**
 * Shared lesson-slug helper: "{title-slug}--{lesson-uuid}".
 * Used by the SEO topic pages, the sitemap, and course pages for
 * consistent internal linking.
 */
export function slugForLesson(title: string, id: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
  return `${base || 'lesson'}--${id}`;
}
