import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Python GitHub Repositories for Pharmacy Students',
  description:
    '36 curated GitHub repositories for B.Pharm students learning Python — Biopython, RDKit, Scanpy, pandas, NumPy, FastAPI and more. Practice code with coursework.',
  alternates: { canonical: 'https://learn.biodockify.com/github' },
  openGraph: {
    url: 'https://learn.biodockify.com/github',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
  },
};

export default function GithubLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Screen-reader text mirroring the client-rendered page content —
          keeps crawlable copy on the page for non-JS crawlers. */}
      <p className="sr-only">
        Curated Python GitHub repositories for pharmacy students: Biopython for bioinformatics, RDKit
        for cheminformatics, Scanpy for single-cell analysis, pandas and NumPy for research data
        handling, plus visualization, machine learning and API toolkits. Browse the full list on the
        page below and practice real code alongside the free BioDockify courses.
      </p>
      {children}
    </>
  );
}
