import { profile } from './portfolio-data';
import { sitePath } from './site-path';

const pages = [
  ['About', '/'],
  ['Education', '/education'],
  ['Experience', '/experience'],
  ['Projects', '/projects'],
  ['Skills', '/skills'],
  ['Contact', '/contact'],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href={sitePath('/')} aria-label="Yii Ming Siang portfolio home">
        <span className="brand-mark">YM</span>
        <span><strong>{profile.name}</strong><small>{profile.title}</small></span>
      </a>
      <nav aria-label="Portfolio pages">
        {pages.map(([label, href]) => <a key={href} href={sitePath(href)}>{label}</a>)}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div><strong>{profile.name}</strong><span>{profile.studentId} · {profile.programme}</span></div>
      <p>K-Youth Digital Portfolio · 2026</p>
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
    </footer>
  );
}

export function PageHero({ kicker, title, summary, number }: { kicker: string; title: string; summary: string; number: string }) {
  return (
    <section className="page-hero">
      <div>
        <p className="eyebrow">{kicker}</p>
        <h1>{title}</h1>
      </div>
      <div className="page-hero-side"><span>{number}</span><p>{summary}</p></div>
    </section>
  );
}

export const detailMetadata = (title: string, description: string) => ({
  title: `${title} | Yii Ming Siang`,
  description,
  openGraph: { title: `${title} | Yii Ming Siang`, description, images: [] },
  twitter: { title: `${title} | Yii Ming Siang`, description, images: [] },
});
