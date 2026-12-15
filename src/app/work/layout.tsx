import type { Metadata } from 'next';
import { OG_IMAGE, SITE_NAME } from '@/config/site';

const description =
  'National conferences, field documentaries and brand rollouts — planned, shot and delivered by one team across Uganda.';

// /work/page.tsx is a client component, so its metadata lives here.
// openGraph replaces the root one rather than merging, so it is complete here.
export const metadata: Metadata = {
  title: 'Work',
  description,
  alternates: { canonical: '/work/' },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_UG',
    url: '/work/',
    title: 'Work — Stratco',
    description,
    images: [{ url: OG_IMAGE, width: 1200, height: 630 }],
  },
};

export default function WorkLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
