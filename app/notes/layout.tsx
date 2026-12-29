import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'B Pharmacy Python Notes (BP-101T) — Free Online',
  description:
    'Read Python for Pharmaceutical Sciences notes (BP-101T) unit-wise — all 5 units free with downloadable PDFs, PCI syllabus aligned. By Dr. Tajuddin.',
  alternates: { canonical: 'https://learn.biodockify.com/notes' },
  openGraph: {
    url: 'https://learn.biodockify.com/notes',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
  },
};

export default function NotesLayout({ children }: { children: React.ReactNode }) {
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'B Pharmacy Python Notes (BP-101T) — All 5 Units Online',
    description:
      'Python for Pharmaceutical Sciences notes (BP-101T) unit-wise, PCI syllabus aligned, free PDFs. By Dr. Tajuddin.',
    author: { '@type': 'Person', name: 'Dr. Tajuddin' },
    publisher: {
      '@type': 'Organization',
      name: 'BioDockify Learn',
      url: 'https://learn.biodockify.com',
      logo: { '@type': 'ImageObject', url: 'https://learn.biodockify.com/logo-horizontal.png' },
    },
    image: 'https://learn.biodockify.com/logo-horizontal.png',
    datePublished: '2026-11-20',
    dateModified: '2026-12-29',
    mainEntityOfPage: 'https://learn.biodockify.com/notes',
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      {children}
    </>
  );
}
