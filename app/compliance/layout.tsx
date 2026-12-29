import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Course Compliance & Syllabus Standards',
  description:
    'How BioDockify Learn courses align with pharma curriculum standards — course overviews, syllabus coverage and quality checks for each of the free courses.',
  alternates: { canonical: 'https://learn.biodockify.com/compliance' },
  openGraph: {
    url: 'https://learn.biodockify.com/compliance',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
  },
};

export default function ComplianceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* The client page renders its heading only after JS loads — this
          server-rendered h1 keeps a crawlable heading on the page. */}
      <h1 className="sr-only">Compliance Dashboard — Training Compliance</h1>
      <p className="sr-only">
        The compliance dashboard shows how each BioDockify Learn course aligns with pharma
        curriculum standards: per-course overviews, PCI syllabus coverage, lesson counts and
        completion requirements. Track training compliance across the 21 free AI-narrated courses
        and monitor recertification status for enrolled learners.
      </p>
      {children}
    </>
  );
}
