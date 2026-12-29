import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Knowledge Base — Pharma & Python Learning Docs',
  description:
    'BioDockify knowledge base: course documents, searchable pharma AI references and course-content Q&A for pharmacy students.',
  alternates: { canonical: 'https://learn.biodockify.com/knowledge' },
  openGraph: {
    url: 'https://learn.biodockify.com/knowledge',
    images: [{ url: 'https://learn.biodockify.com/logo-horizontal.png', width: 1000, height: 320, alt: 'BioDockify Learn' }],
  },
};

export default function KnowledgeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
