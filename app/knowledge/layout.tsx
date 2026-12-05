import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Knowledge Base — Pharma & Python Learning Docs',
  description:
    'BioDockify knowledge base: course documents, searchable pharma AI references and course-content Q&A for pharmacy students learning Python and drug discovery.',
  alternates: { canonical: 'https://learn.biodockify.com/knowledge' },
};

export default function KnowledgeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
