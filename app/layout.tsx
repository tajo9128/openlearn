import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import '@openmaic/renderer/fonts.css';
import 'animate.css';
import 'katex/dist/katex.min.css';
import { ThemeProvider } from '@/lib/hooks/use-theme';
import { I18nProvider } from '@/lib/hooks/use-i18n';
import { Toaster } from '@/components/ui/sonner';
import { ServerProvidersInit } from '@/components/server-providers-init';
import { AccessCodeGuard } from '@/components/access-code-guard';
import { NavBar } from '@/components/learning/NavBar';

const inter = localFont({
  src: '../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  variable: '--font-sans',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: {
    default: 'BioDockify Learn — Free AI Pharmacy Courses & Python Notes',
    template: '%s | BioDockify',
  },
  description:
    'Free AI-narrated pharmacy courses, B.Pharm Python notes PDFs and completion certificates — learn drug discovery, docking, Python and pharmacology free.',
  alternates: { canonical: 'https://learn.biodockify.com' },
  keywords: [
    'pharmacy education platform',
    'AI-narrated pharmacy courses',
    'free pharmacy courses online',
    'B pharmacy python notes',
    'molecular docking course',
    'drug discovery learning',
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "any" }],
  },
  openGraph: {
    siteName: 'BioDockify Learn',
    type: 'website',
    url: 'https://learn.biodockify.com',
    // Inherited by every page that doesn't define its own og:image
    images: [
      {
        url: 'https://learn.biodockify.com/logo-horizontal.png',
        width: 1000,
        height: 320,
        alt: 'BioDockify Learn',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://learn.biodockify.com/logo-horizontal.png'],
  },
};

const BASE = 'https://learn.biodockify.com';

const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'BioDockify',
  alternateName: 'BioDockify Learn',
  url: 'https://www.biodockify.com',
  logo: 'https://learn.biodockify.com/logo-horizontal.png',
  sameAs: ['https://www.biodockify.com'],
  description:
    'BioDockify builds free AI-powered pharmaceutical education tools and courses for pharmacy students.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <ThemeProvider>
          <I18nProvider>
            <ServerProvidersInit />
            <AccessCodeGuard><NavBar />{children}</AccessCodeGuard>
            <Toaster position="top-center" />
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
