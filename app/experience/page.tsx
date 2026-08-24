import type { Metadata } from 'next';
import { detailMetadata, PageHero } from '../components';
import { experience } from '../portfolio-data';
import { sitePath } from '../site-path';

export const metadata: Metadata = detailMetadata(
  'Experience',
  'Sales, onboarding, technical support, QA and POS-integration experience at Pixalink Sdn Bhd.'
);

export default function ExperiencePage() {
  return (
    <main id="main-content">
      <PageHero
        kicker="Experience"
        number="03"
        title="Helping merchants move from interest to confident use."
        summary="My Pixalink internship sits at the intersection of commercial communication, system delivery and technical problem-solving."
      />

      <section className="content-section experience-lead">
        <div className="experience-title">
          <span>{experience.period}</span>
          <p>{experience.duration}</p>
        </div>
        <div>
          <p className="eyebrow">{experience.organisation}</p>
          <h2>{experience.role}</h2>
          <p className="large-copy">{experience.summary}</p>
        </div>
        <div className="achievement-card"><span>Verified achievement</span><strong>20+</strong><p>merchants onboarded</p></div>
      </section>

      <section className="content-section responsibility-section">
        <div className="section-intro"><p className="eyebrow">Responsibilities</p><h2>One role across the merchant lifecycle.</h2></div>
        <div className="responsibility-grid six-grid">
          {experience.responsibilities.map((item) => (
            <article key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.description}</p></article>
          ))}
        </div>
      </section>

      <section className="content-section work-insight">
        <div className="insight-photo"><img src={sitePath('/images/pixalink-platform.webp')} alt="Pixalink loyalty platform interface and business dashboard" /></div>
        <div>
          <p className="eyebrow">What the work taught me</p>
          <h2>Successful onboarding is an adoption problem, not only a setup task.</h2>
          <p>I learned that merchants may be delayed by undecided voucher strategies, incomplete staff training, slow responses or uncoordinated configuration changes. My approach became more structured: clarify the goal, confirm ownership, configure and test, train the users, then support and improve.</p>
          <div className="pill-list">{['Eats365', 'Zeoniq', 'AutoCount'].map((item) => <span key={item}>{item}</span>)}</div>
        </div>
      </section>

      <section className="content-section tools-section">
        <p className="eyebrow">Tools used</p>
        <div className="tool-cloud">{experience.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
      </section>

      <section className="next-page"><span>See what I built</span><a href={sitePath('/projects')}>Projects <b>→</b></a></section>
    </main>
  );
}
