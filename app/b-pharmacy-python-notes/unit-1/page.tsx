import { UnitNotesPage } from '@/components/learning/unit-notes-page';

export const metadata = {
  title: 'Unit 1 Python Notes — B.Pharm PDF (BP-101T)',
  description:
    'Free Unit 1 Python notes for B.Pharm (BP-101T PCI syllabus): Introduction to Python & Pharmaceutical Applications, with exam focus and PDF download.',
  alternates: { canonical: 'https://learn.biodockify.com/b-pharmacy-python-notes/unit-1' },
  openGraph: {
    title: 'Unit 1 Python Notes B Pharmacy PDF — BP-101T',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
    description:
      'Free BP-101T Unit 1 notes PDF — Introduction to Python & Pharmaceutical Applications. PCI syllabus, exam focus included.',
  },
};

export default function Unit1Page() {
  return <UnitNotesPage unit={1} />;
}
