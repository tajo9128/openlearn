import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Study Tutor for Pharmacy Students',
  description:
    'BioDockify Brain: an AI tutor that answers pharmacology, drug discovery and Python questions using your course content. Free for pharmacy students.',
  alternates: { canonical: 'https://learn.biodockify.com/brain' },
  openGraph: {
    url: 'https://learn.biodockify.com/brain',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
  },
};

export default function BrainLayout({ children }: { children: React.ReactNode }) {
  return children;
}
