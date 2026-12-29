import { UnitNotesPage } from '@/components/learning/unit-notes-page';

export const metadata = {
  title: 'Unit 3 Python Notes — Lists, Tuples, Sets, Dicts',
  description:
    'Free Unit 3 Python notes for B.Pharm (BP-101T PCI syllabus): data structures — lists, tuples, sets and dictionaries, with exam focus and PDF download.',
  alternates: { canonical: 'https://learn.biodockify.com/b-pharmacy-python-notes/unit-3' },
  openGraph: {
    title: 'Unit 3 Python Notes B Pharmacy PDF — BP-101T',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
    description: 'Free BP-101T Unit 3 notes PDF — data structures in Python. PCI syllabus, exam focus included.',
  },
};

export default function Unit3Page() {
  return <UnitNotesPage unit={3} />;
}
