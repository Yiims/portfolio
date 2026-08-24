import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? 'http://localhost:3000'),
  title: 'Yii Ming Siang | Software Engineering Portfolio',
  description: 'K-Youth digital portfolio highlighting Yii Ming Siang’s Laravel loyalty-system FYP and cross-functional internship at Pixalink Sdn Bhd.',
  openGraph: {
    title: 'Yii Ming Siang | Software Engineering Portfolio',
    description: 'From building a loyalty-system FYP to supporting real merchant adoption at Pixalink.',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Yii Ming Siang — Software Engineering Portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yii Ming Siang | Software Engineering Portfolio',
    description: 'From building a loyalty-system FYP to supporting real merchant adoption at Pixalink.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
