import { UnitNotesPage } from '@/components/learning/unit-notes-page';

export const metadata = {
  title: 'Unit 2 Python Notes — Functions, Modules, Strings',
  description:
    'Free Unit 2 Python notes for B.Pharm (BP-101T PCI syllabus): Functions, Modules and Strings, with exam focus, pharma examples and PDF download.',
  alternates: { canonical: 'https://learn.biodockify.com/b-pharmacy-python-notes/unit-2' },
  openGraph: {
    title: 'Unit 2 Python Notes B Pharmacy PDF — BP-101T',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
    description: 'Free BP-101T Unit 2 notes PDF — Functions, Modules and Strings. PCI syllabus, exam focus included.',
  },
};

export default function Unit2Page() {
  return <UnitNotesPage unit={2} />;
}
