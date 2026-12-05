import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Python GitHub Repositories for Pharmacy Students',
  description:
    '36 curated GitHub repositories for B.Pharm students learning Python — Biopython, RDKit, Scanpy, pandas, NumPy, FastAPI and more. Practice code with coursework.',
  alternates: { canonical: 'https://learn.biodockify.com/github' },
};

export default function GithubLayout({ children }: { children: React.ReactNode }) {
  return children;
}
