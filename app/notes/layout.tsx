import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'B Pharmacy Python Notes (BP-101T) — Free Online',
  description:
    'Read Python for Pharmaceutical Sciences notes (BP-101T) unit-wise — all 5 units free with downloadable PDFs, PCI syllabus aligned. By Dr. Tajuddin.',
  alternates: { canonical: 'https://learn.biodockify.com/notes' },
};

export default function NotesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
