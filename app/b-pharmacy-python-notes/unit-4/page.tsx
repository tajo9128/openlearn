import { UnitNotesPage } from '@/components/learning/unit-notes-page';

export const metadata = {
  title: 'Unit 4 Python Notes — File Handling & Exceptions',
  description:
    'Free Unit 4 Python notes for B.Pharm (BP-101T PCI syllabus): file handling, exceptions and libraries, with exam focus, pharma examples and PDF download.',
  alternates: { canonical: 'https://learn.biodockify.com/b-pharmacy-python-notes/unit-4' },
  openGraph: {
    title: 'Unit 4 Python Notes B Pharmacy PDF — BP-101T',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
    description: 'Free BP-101T Unit 4 notes PDF — file handling, exceptions and libraries. PCI syllabus included.',
  },
};

export default function Unit4Page() {
  return <UnitNotesPage unit={4} />;
}
