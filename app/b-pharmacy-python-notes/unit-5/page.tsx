import { UnitNotesPage } from '@/components/learning/unit-notes-page';

export const metadata = {
  title: 'Unit 5 Python Notes — NumPy, Pandas, Visualization',
  description:
    'Free Unit 5 Python notes for B.Pharm (BP-101T PCI syllabus): NumPy, Pandas and data visualization, with exam focus, pharma examples and PDF download.',
  alternates: { canonical: 'https://learn.biodockify.com/b-pharmacy-python-notes/unit-5' },
  openGraph: {
    title: 'Unit 5 Python Notes B Pharmacy PDF — BP-101T',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
    description: 'Free BP-101T Unit 5 notes PDF — NumPy, Pandas and visualization. PCI syllabus included.',
  },
};

export default function Unit5Page() {
  return <UnitNotesPage unit={5} />;
}
