import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Course Compliance & Syllabus Standards',
  description:
    'How BioDockify Learn courses align with pharma curriculum standards — course overviews, syllabus coverage and quality checks for each of the free courses.',
  alternates: { canonical: 'https://learn.biodockify.com/compliance' },
};

export default function ComplianceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
