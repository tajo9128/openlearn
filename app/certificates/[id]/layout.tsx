import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const BASE = 'https://learn.biodockify.com';

type CertRow = {
  id: string;
  certificate_number: string | null;
  issued_at: string | null;
  metadata?: { student_name?: string; course_title?: string } | null;
};

const HEADERS = () => ({
  apikey: process.env.SUPABASE_ANON_KEY || '',
  Authorization: `Bearer ${process.env.SUPABASE_ANON_KEY || ''}`,
});

async function certMeta(id: string): Promise<CertRow | null> {
  try {
    const res = await fetch(
      `${process.env.SUPABASE_URL}/rest/v1/learning_certificates?id=eq.${encodeURIComponent(id)}&select=id,certificate_number,issued_at,metadata`,
      { headers: HEADERS(), next: { revalidate: 3600 } },
    );
    if (!res.ok) return null;
    const rows = (await res.json()) as CertRow[];
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

/**
 * Certificate verification pages get real metadata (title/description/canonical),
 * and URLs for certificates that no longer exist return a proper 404 instead of
 * a "not found" shell with a 200 status.
 */
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const cert = await certMeta(id);
  if (!cert) {
    return { title: 'Certificate Not Found', robots: { index: false, follow: false } };
  }
  const number = cert.certificate_number ?? cert.id.slice(0, 8);
  const student = cert.metadata?.student_name;
  const course = cert.metadata?.course_title;
  const description = student
    ? `BioDockify training certificate ${number} issued to ${student}${course ? ` for the ${course} programme` : ''}. Verify authenticity on BioDockify Learn.`.slice(0, 150)
    : `BioDockify training certificate ${number}. Verify authenticity on BioDockify Learn.`;
  return {
    title: `Certificate ${number}`,
    description,
    alternates: { canonical: `${BASE}/certificates/${cert.id}` },
    robots: { index: true, follow: true },
  };
}

export default async function CertificateLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cert = await certMeta(id);
  // Deleted/unknown certificate ids must 404, not render an empty 200 shell.
  if (!cert) notFound();
  return <>{children}</>;
}
