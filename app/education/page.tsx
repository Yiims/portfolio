import type { Metadata } from 'next';
import { detailMetadata, PageHero } from '../components';
import { education } from '../portfolio-data';
import { sitePath } from '../site-path';

export const metadata: Metadata = detailMetadata(
  'Education',
  'Education journey of Yii Ming Siang at Universiti Malaysia Sabah, from Foundation in Science to Software Engineering.'
);

export default function EducationPage() {
  return (
    <main id="main-content">
      <PageHero
        kicker="Education"
        number="02"
        title="Learning to build—then learning to deliver."
        summary="My education developed the technical foundation; real projects and internship work showed me how software must respond to users, operations and business goals."
      />

      <section className="content-section education-list">
        {education.map((item, index) => (
          <article className="education-entry" key={item.period}>
            <div className="entry-marker"><span>{String(index + 1).padStart(2, '0')}</span><i /></div>
            <div className="entry-period"><span>{item.period}</span>{item.result && <strong>{item.result}</strong>}</div>
            <div className="entry-main">
              <p>{item.institution}</p>
              <h2>{item.qualification}</h2>
              <p className="entry-summary">{item.summary}</p>
              <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>

      <section className="content-section learning-bridge">
        <div>
          <p className="eyebrow">A turning point</p>
          <h2>My FYP became more than an academic requirement.</h2>
        </div>
        <p>The Laravel loyalty-system project helped me understand points, rewards, referrals and campaign logic. That relevant foundation created the opportunity to join Pixalink and work with a production loyalty platform.</p>
      </section>

      <section className="next-page"><span>Next chapter</span><a href={sitePath('/experience')}>Experience <b>→</b></a></section>
    </main>
  );
}
