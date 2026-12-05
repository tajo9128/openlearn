import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Learning Cohorts — Study Pharma & Python Together',
  description:
    'Join or create learning cohorts on BioDockify Learn: study groups for pharmacy students working through Python, drug discovery and AI courses together.',
  alternates: { canonical: 'https://learn.biodockify.com/cohorts' },
};

export default function CohortsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
