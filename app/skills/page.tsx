import type { Metadata } from 'next';
import { detailMetadata, PageHero } from '../components';
import { skillGroups } from '../portfolio-data';
import { sitePath } from '../site-path';

export const metadata: Metadata = detailMetadata(
  'Skills',
  'Technical, customer-facing and professional skills of Yii Ming Siang.'
);

const evidence = [
  ['Communication', 'Pitched a software platform, conducted demonstrations, trained merchants and explained support solutions.'],
  ['Problem-solving', 'Separated training, configuration, integration and product issues before selecting an action.'],
  ['Technical literacy', 'Built a Laravel application, understood loyalty-system logic and contributed to QA and debugging.'],
  ['Stakeholder coordination', 'Worked with merchants, internal colleagues and external POS partners across delivery stages.'],
];

export default function SkillsPage() {
  return (
    <main id="main-content">
      <PageHero
        kicker="Skills"
        number="05"
        title="Technical enough to investigate. Clear enough to explain."
        summary="My strongest skill is translating between business needs, user behaviour and system behaviour."
      />

      <section className="content-section skill-directory">
        {skillGroups.map((group, index) => (
          <article key={group.title}>
            <div><span>{String(index + 1).padStart(2, '0')}</span><h2>{group.title}</h2></div>
            <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </section>

      <section className="content-section evidence-section">
        <div className="section-intro"><p className="eyebrow">Evidence, not labels</p><h2>How I have applied these skills.</h2></div>
        <div className="evidence-grid">{evidence.map(([title, description]) => <article key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="content-section language-band">
        <p className="eyebrow">Languages</p>
        <div><span>English</span><span>Chinese</span><span>Malay</span></div>
      </section>

      <section className="next-page"><span>Start a conversation</span><a href={sitePath('/contact')}>Contact <b>→</b></a></section>
    </main>
  );
}
