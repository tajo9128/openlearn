import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free Pharmaceutical Courses — AI Video Lessons',
  description:
    'Learn pharma research free: Python, molecular docking, drug discovery, pharmacology and AI. AI-narrated video courses with quizzes and free certificates.',
  keywords: [
    'free pharmaceutical courses',
    'pharmacy courses online free',
    'python for pharmacy',
    'molecular docking course',
    'drug discovery course free',
    'AI in pharmacy course',
    'pharmacology online course',
    'B Pharmacy online courses',
  ],
  alternates: { canonical: 'https://learn.biodockify.com/courses' },
  openGraph: {
    title: 'Free Pharmaceutical Courses — AI-Narrated Video Lessons',
    description:
      '21 free courses: Python for pharmacy, molecular docking, drug discovery, pharmacology, AI. Interactive video lessons with certificates.',
    url: 'https://learn.biodockify.com/courses',
    type: 'website',
    images: [
      {
        url: 'https://learn.biodockify.com/logo-horizontal.png',
        width: 1000,
        height: 320,
        alt: 'BioDockify Learn',
      },
    ],
  },
};

export default function CoursesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
