import type { Metadata } from 'next';
import { detailMetadata, PageHero } from '../components';
import { fyp } from '../portfolio-data';
import { sitePath } from '../site-path';

export const metadata: Metadata = detailMetadata(
  'Projects',
  'Customer Acquisition and Retention System for SMEs, an individual Laravel Final Year Project by Yii Ming Siang.'
);

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <PageHero
        kicker="Projects"
        number="04"
        title="Building systems around real customer behaviour."
        summary="My projects connect software-engineering practice with a practical question: how can technology help a business attract, retain and support customers?"
      />

      <section className="content-section project-feature">
        <div className="project-heading">
          <div><p className="eyebrow">Featured · {fyp.type}</p><h2>{fyp.title}</h2></div>
          <span>Laravel<br />Web application</span>
        </div>

        <div className="project-story">
          <article><span>01 · Problem</span><p>{fyp.problem}</p></article>
          <article><span>02 · Solution</span><p>{fyp.solution}</p></article>
          <article><span>03 · My contribution</span><p>{fyp.contribution}</p></article>
          <article className="outcome"><span>04 · Outcome</span><p>{fyp.outcome}</p></article>
        </div>

        <div className="feature-map" aria-label="Final Year Project feature overview">
          <div className="feature-centre"><small>Core objective</small><strong>Acquire<br />+ retain</strong></div>
          {fyp.features.map(([title, description], index) => (
            <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{description}</p></article>
          ))}
        </div>

        <div className="project-tech"><span>Technologies</span><div>{fyp.technologies.map((tech) => <i key={tech}>{tech}</i>)}</div></div>
      </section>

      <section className="content-section capstone-project">
        <div>
          <p className="eyebrow">Professional case study · K-Youth Capstone</p>
          <h2>Supporting End-to-End Merchant Delivery</h2>
          <p>I converted my Pixalink internship experience into a structured case study covering problem redefinition, onboarding alternatives, decision-making, qualitative outcomes and recommendations.</p>
        </div>
        <div className="document-links compact-documents">
          <a href={sitePath('/downloads/Yii-Ming-Siang-KYouth-Capstone-Report.docx')} download><span>DOCX</span><strong>Capstone report</strong><small>15-page case study ↓</small></a>
          <a href={sitePath('/downloads/Yii-Ming-Siang-KYouth-Capstone-Presentation.pptx')} download><span>PPTX</span><strong>Presentation</strong><small>7-slide talk track ↓</small></a>
        </div>
      </section>

      <section className="next-page"><span>Explore my capabilities</span><a href={sitePath('/skills')}>Skills <b>→</b></a></section>
    </main>
  );
}
