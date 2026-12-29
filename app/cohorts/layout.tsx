import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Learning Cohorts — Study Pharma & Python Together',
  description:
    'Join or create learning cohorts on BioDockify Learn: study groups for pharmacy students working through Python, drug discovery and AI courses together.',
  alternates: { canonical: 'https://learn.biodockify.com/cohorts' },
  openGraph: {
    url: 'https://learn.biodockify.com/cohorts',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
  },
};

export default function CohortsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* The client page renders its heading only after JS loads — this
          server-rendered h1 keeps a crawlable heading on the page. */}
      <h1 className="sr-only">Learning Cohorts — Training Programs</h1>
      <p className="sr-only">
        BioDockify Learn cohorts are study groups for pharmacy students working through the free
        AI-narrated courses together. Create a cohort for your class or friends, set shared goals,
        track everyone&apos;s lesson progress and completion, and keep each other motivated through
        Python, drug discovery, bioinformatics and AI tracks. Training program compliance and
        recertification status are tracked per cohort.
      </p>
      {children}
    </>
  );
}
