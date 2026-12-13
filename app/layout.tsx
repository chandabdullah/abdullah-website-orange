import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/inter';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './globals.css';
import { site } from '@/content/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} · ${site.role}, ${site.company}`,
  description: site.description,
  openGraph: {
    title: `${site.name} · I turn messy problems into simple systems`,
    description: `${site.role} at ${site.company}. Projects I managed, products built with a team, personal apps and open source.`,
    url: site.url,
    siteName: site.name,
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: `${site.name} · I turn messy problems into simple systems`, description: site.description },
  alternates: { canonical: '/' },
};

export const viewport: Viewport = { themeColor: site.surface };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
