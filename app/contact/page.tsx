import type { Metadata } from 'next';
import { detailMetadata, PageHero } from '../components';
import { profile } from '../portfolio-data';
import { sitePath } from '../site-path';

export const metadata: Metadata = detailMetadata(
  'Contact',
  'Contact details for Yii Ming Siang, Pixalink Sales & Onboarding and Software Engineering student.'
);

export default function ContactPage() {
  return (
    <main id="main-content">
      <PageHero
        kicker="Contact"
        number="06"
        title="Let’s talk about technology, merchants and better onboarding."
        summary="I am interested in continuing in sales and onboarding roles where I can combine customer communication with technical understanding."
      />

      <section className="content-section contact-layout">
        <div className="contact-photo"><img src={sitePath('/images/yii-ming-siang.jpg')} alt="Portrait of Yii Ming Siang" /></div>
        <div className="contact-details">
          <p className="eyebrow">Direct contact</p>
          <h2>Available through email, phone or LinkedIn.</h2>
          <div className="contact-list">
            <a href={`mailto:${profile.email}`}><span>Email</span><strong>{profile.email}</strong><b>↗</b></a>
            <a href={`tel:${profile.phoneHref}`}><span>Phone</span><strong>{profile.phone}</strong><b>↗</b></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><span>LinkedIn</span><strong>Ming Siang Yii</strong><b>↗</b></a>
          </div>
        </div>
      </section>

      <section className="content-section contact-close">
        <div><p className="eyebrow">Career direction</p><h2>{profile.career}</h2></div>
        <div><span>Languages</span><p>{profile.languages.join(' · ')}</p></div>
      </section>
    </main>
  );
}
