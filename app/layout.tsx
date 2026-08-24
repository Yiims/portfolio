import type { Metadata } from 'next';
import './globals.css';
import { SiteFooter, SiteHeader } from './components';
import { sitePath } from './site-path';

const siteUrl = new URL(process.env.SITE_URL ?? 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl.origin),
  title: 'Yii Ming Siang | Software Engineering Portfolio',
  description: 'Personal portfolio of Yii Ming Siang, a Software Engineering student and Pixalink Sales & Onboarding intern.',
  openGraph: {
    title: 'Yii Ming Siang | Software Engineering Portfolio',
    description: 'Software Engineering, merchant onboarding, projects, skills and experience.',
    type: 'website',
    images: [{ url: sitePath('/og.png'), width: 1200, height: 630, alt: 'Yii Ming Siang — Software Engineering Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yii Ming Siang | Software Engineering Portfolio',
    description: 'Software Engineering, merchant onboarding, projects, skills and experience.',
    images: [sitePath('/og.png')],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
