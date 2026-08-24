const responsibilities = [
  {
    number: '01',
    title: 'Win the right merchants',
    body: 'Pitched the platform, demonstrated realistic loyalty use cases and connected product features to business goals.',
  },
  {
    number: '02',
    title: 'Launch with clarity',
    body: 'Handled client handshakes, system setup, training and coordination with POS partners including Eats365, Zeoniq and AutoCount.',
  },
  {
    number: '03',
    title: 'Stabilise and improve',
    body: 'Supported merchants, debugged reported problems, tested updates and prepared actionable bug reports and feature requests.',
  },
];

const fypFeatures = [
  ['Points', 'Create earning rules that encourage repeat purchases.'],
  ['Rewards', 'Turn accumulated value into clear customer incentives.'],
  ['Referrals', 'Support customer acquisition through member advocacy.'],
  ['Email campaigns', 'Reconnect with customers using targeted communication.'],
];

const skillEvidence = [
  ['Communication', 'Pitching, demonstrations, merchant training and support conversations.'],
  ['Problem-solving', 'Classifying issues before reproducing, escalating and retesting them.'],
  ['Technical literacy', 'Applying Laravel and software-engineering knowledge to product logic and QA.'],
  ['Stakeholder coordination', 'Working across merchants, internal teams and external POS partners.'],
  ['Quality assurance', 'Testing features, documenting unexpected behaviour and verifying corrections.'],
  ['Commercial awareness', 'Translating loyalty features into practical business use cases.'],
];

export default function Home() {
  return (
    <main>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Yii Ming Siang portfolio home">
          <span className="brand-mark">YM</span>
          <span>
            <strong>Yii Ming Siang</strong>
            <small>Software Engineering</small>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#internship">Internship</a>
          <a href="#fyp">FYP</a>
          <a href="#skills">Skills</a>
          <a className="nav-cta" href="#documents">Documents</a>
        </nav>
      </header>

      <div id="main-content">
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">K-Youth Nurture 2026 · Digital Portfolio</p>
            <h1>I bridge software<br />and <span>merchant adoption.</span></h1>
            <p className="hero-summary">
              A Software Engineering student who entered Pixalink through an individual loyalty-system FYP—and learned how sales, onboarding, support and QA turn software into real business value.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#internship">Explore my work</a>
              <a className="button secondary" href="/downloads/Yii-Ming-Siang-KYouth-Capstone-Report.docx" download>Download report</a>
            </div>
          </div>

          <aside className="hero-card" aria-label="Portfolio overview">
            <div className="hero-card-top">
              <span className="status-dot" />
              <span>Portfolio snapshot</span>
              <span className="card-code">BI22110016</span>
            </div>
            <div className="hero-card-main">
              <span className="profile-monogram">YMS</span>
              <p>Sales &amp; Onboarding Intern</p>
              <h2>Pixalink Sdn Bhd</h2>
              <span className="programme">HC00 · Software Engineering<br />Universiti Malaysia Sabah</span>
            </div>
            <dl className="stat-grid">
              <div><dt>24</dt><dd>weeks</dd></div>
              <div><dt>6</dt><dd>work areas</dd></div>
              <div><dt>3</dt><dd>POS partners</dd></div>
            </dl>
          </aside>
        </section>

        <section className="connection-strip" aria-label="Portfolio narrative">
          <span>01 · BUILD</span>
          <strong>FYP loyalty-system foundation</strong>
          <i aria-hidden="true">→</i>
          <span>02 · APPLY</span>
          <strong>Real merchant delivery at Pixalink</strong>
          <i aria-hidden="true">→</i>
          <span>03 · GROW</span>
          <strong>Business + technical perspective</strong>
        </section>

        <section className="section internship" id="internship">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Featured experience · Internship</p>
              <h2>Supporting the full merchant journey</h2>
            </div>
            <p>
              My official role was Sales &amp; Onboarding, but the work crossed commercial, operational and technical boundaries throughout the loyalty-programme lifecycle.
            </p>
          </div>

          <div className="experience-visual">
            <div className="image-frame">
              <img src="/images/pixalink-platform.webp" alt="Pixalink loyalty platform showing a business dashboard, customer portal and campaign features" />
              <span className="image-label">Cloud-based loyalty platform</span>
            </div>
            <div className="experience-note">
              <span>Representative merchant context</span>
              <strong>ClucknCone</strong>
              <p>Used in my capstone to explain how business needs move through setup, training, support and ongoing change—without disclosing confidential commercial data.</p>
            </div>
          </div>

          <div className="responsibility-grid">
            {responsibilities.map((item) => (
              <article key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section insight-section">
          <div className="section-heading compact">
            <div>
              <p className="eyebrow">Case-study insight</p>
              <h2>The bottleneck was readiness—not feature availability.</h2>
            </div>
          </div>

          <div className="problem-grid">
            <article className="problem-card expected">
              <span>What I expected</span>
              <h3>Explain → configure → train → launch</h3>
              <p>I initially viewed onboarding mainly as product explanation followed by correct technical setup.</p>
            </article>
            <article className="problem-card discovered">
              <span>What I discovered</span>
              <h3>Strategy + ownership + settings + staff behaviour</h3>
              <p>Voucher decisions, slow responses, repeated questions and uncoordinated setting changes created rework even when the software worked correctly.</p>
            </article>
          </div>

          <div className="solution-line">
            <div>
              <small>My selected approach</small>
              <strong>Readiness-gated guided onboarding</strong>
            </div>
            <ol>
              <li><span>1</span>Align goals and loyalty mechanics</li>
              <li><span>2</span>Configure and test customer/staff journeys</li>
              <li><span>3</span>Train, support, classify and improve</li>
            </ol>
          </div>
        </section>

        <section className="section fyp-section" id="fyp">
          <div className="fyp-intro">
            <p className="eyebrow">Featured project · Individual FYP</p>
            <h2>Customer Acquisition and Retention System for SMEs</h2>
            <p>
              Built with Laravel to help small and medium enterprises manage basic loyalty activities in one system instead of relying on disconnected manual processes.
            </p>
            <div className="tech-row">
              <span>Laravel</span><span>Individual project</span><span>Web application</span>
            </div>
          </div>

          <div className="fyp-system" aria-label="FYP feature overview">
            <div className="system-centre">
              <span>SME</span>
              <strong>Acquisition<br />+ retention</strong>
            </div>
            {fypFeatures.map(([title, description], index) => (
              <article key={title} className={`feature feature-${index + 1}`}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section bridge-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">From classroom to workplace</p>
              <h2>The FYP opened the door. The internship changed the lesson.</h2>
            </div>
            <p>Building the prototype taught me loyalty logic. Supporting production merchants taught me that adoption depends just as much on people, strategy and communication.</p>
          </div>
          <div className="bridge-table" role="table" aria-label="How FYP knowledge transferred to Pixalink">
            <div className="bridge-head" role="row">
              <span role="columnheader">FYP foundation</span>
              <span role="columnheader">Applied at Pixalink</span>
            </div>
            {[
              ['Points and reward rules', 'Explaining practical merchant use cases and checking configuration'],
              ['User roles and workflows', 'Training managers and frontline users for different responsibilities'],
              ['Feature development and testing', 'QA, bug reproduction, feature requests and retesting'],
              ['System data flow', 'Understanding POS dependencies and integration coordination'],
            ].map(([left, right]) => (
              <div className="bridge-row" role="row" key={left}>
                <span role="cell">{left}</span>
                <span role="cell">{right}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Skills with evidence</p>
              <h2>What I can contribute</h2>
            </div>
            <p>My strongest capability is translating between business needs, user behaviour and system behaviour.</p>
          </div>
          <div className="skills-grid">
            {skillEvidence.map(([title, description], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="tools-band">
            <span>Tools used</span>
            <p>WhatsApp · AppSheet · Spreadsheets · Slack · ClickUp · GitHub</p>
          </div>
        </section>

        <section className="section documents-section" id="documents">
          <div>
            <p className="eyebrow">Portfolio documents</p>
            <h2>Explore the complete capstone case study.</h2>
            <p>The report contains the full analysis, evidence boundaries, recommendations and professional reflection. The seven-slide deck summarises the story for a presentation under seven minutes.</p>
          </div>
          <div className="document-links">
            <a href="/downloads/Yii-Ming-Siang-KYouth-Capstone-Report.docx" download>
              <span>DOCX</span>
              <strong>Capstone report</strong>
              <small>15-page case study ↓</small>
            </a>
            <a href="/downloads/Yii-Ming-Siang-KYouth-Capstone-Presentation.pptx" download>
              <span>PPTX</span>
              <strong>Presentation deck</strong>
              <small>7 slides · 6:35 talk track ↓</small>
            </a>
          </div>
        </section>
      </div>

      <footer>
        <div>
          <strong>Yii Ming Siang</strong>
          <span>BI22110016 · HC00 Software Engineering</span>
        </div>
        <p>Prepared for K-Youth Nurture 2026</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
