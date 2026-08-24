import { profile } from './portfolio-data';
import { sitePath } from './site-path';

export default function AboutPage() {
  return (
    <main id="main-content">
      <section className="hero personal-hero">
        <div className="hero-copy">
          <p className="eyebrow">About · {profile.name}</p>
          <h1>Sales, onboarding<br />&amp; <span>technical problem-solving.</span></h1>
          <p className="hero-summary">{profile.introduction}</p>
          <div className="hero-actions">
            <a className="button primary" href={sitePath('/experience')}>View my experience</a>
            <a className="button secondary" href={sitePath('/contact')}>Contact me</a>
          </div>
        </div>
        <figure className="personal-card">
          <img src={sitePath('/images/yii-ming-siang.jpg')} alt="Yii Ming Siang standing on a city street" />
          <figcaption>
            <span>Current focus</span>
            <strong>Customer-facing technology roles</strong>
            <p>Sales · Onboarding · Customer success · Technical support</p>
          </figcaption>
        </figure>
      </section>

      <section className="about-overview">
        <p className="eyebrow">What drives me</p>
        <div>
          <h2>I like working where people, business needs and software meet.</h2>
          <p>{profile.career}</p>
        </div>
        <dl>
          <div><dt>20+</dt><dd>merchants onboarded</dd></div>
          <div><dt>3.48</dt><dd>current CGPA</dd></div>
          <div><dt>3</dt><dd>languages spoken</dd></div>
        </dl>
      </section>

      <section className="content-section path-section">
        <div className="section-intro">
          <p className="eyebrow">My path</p>
          <h2>From building software to helping people adopt it.</h2>
        </div>
        <div className="path-grid">
          <article><span>2021</span><strong>Science foundation</strong><p>Built analytical and problem-solving fundamentals at UMS.</p></article>
          <article><span>2022</span><strong>Software Engineering</strong><p>Started developing technical skills through formal study and projects.</p></article>
          <article><span>2025</span><strong>Loyalty-system FYP</strong><p>Built an individual Laravel system for SME customer acquisition and retention.</p></article>
          <article><span>2026</span><strong>Pixalink internship</strong><p>Applied technical knowledge across sales, onboarding, support, QA and integrations.</p></article>
        </div>
      </section>

      <section className="content-section values-section">
        <div className="section-intro">
          <p className="eyebrow">How I work</p>
          <h2>Three principles I bring to a team.</h2>
        </div>
        <div className="three-grid">
          <article><span>01</span><h3>Understand before proposing</h3><p>I start with the business goal, user workflow and actual problem before recommending a feature or setup.</p></article>
          <article><span>02</span><h3>Translate clearly</h3><p>I make technical behaviour understandable to merchants and turn vague issues into useful information for technical teams.</p></article>
          <article><span>03</span><h3>Follow through</h3><p>I support setup, training, debugging and retesting so that a solution works beyond the first demonstration.</p></article>
        </div>
      </section>

      <section className="next-page"><span>Continue exploring</span><a href={sitePath('/education')}>Education <b>→</b></a></section>
    </main>
  );
}
