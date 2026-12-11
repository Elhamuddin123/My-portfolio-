import { contact, profile, work } from './content';

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="arrow-icon">
      <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 18 18" fill="none" className="arrow-icon">
      <path d="M3.5 9h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Monogram() {
  return (
    <span className="monogram" aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none">
        <circle cx="22" cy="22" r="20.5" stroke="currentColor" strokeOpacity=".48" />
        <path d="M18.2 13.5h-6.1v17h6.1m-6.1-8.5h5.5m7-8.5h6.1v17h-6.1m0-8.5h5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="36" cy="34" r="2.2" fill="#73A9FF" />
      </svg>
    </span>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-label="Abstract route and software diagram" role="img">
      <div className="art-topline"><span>FIELD NOTES</span><span>FM—001</span></div>
      <svg className="art-diagram" viewBox="0 0 600 540" fill="none" aria-hidden="true">
        <defs>
          <pattern id="dot-grid" width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".8" fill="#91A6BA" fillOpacity=".26" />
          </pattern>
          <linearGradient id="orbit-stroke" x1="88" y1="97" x2="516" y2="445" gradientUnits="userSpaceOnUse">
            <stop stopColor="#73A9FF" stopOpacity=".75" />
            <stop offset="1" stopColor="#73A9FF" stopOpacity=".08" />
          </linearGradient>
          <radialGradient id="core" cx="0" cy="0" r="1" gradientTransform="matrix(0 144 -144 0 296 266)" gradientUnits="userSpaceOnUse">
            <stop stopColor="#244872" stopOpacity=".72" />
            <stop offset="1" stopColor="#11243A" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="600" height="540" fill="url(#dot-grid)" />
        <ellipse cx="302" cy="270" rx="199" ry="116" transform="rotate(-26 302 270)" stroke="url(#orbit-stroke)" />
        <ellipse cx="302" cy="270" rx="155" ry="214" transform="rotate(40 302 270)" stroke="#7699BE" strokeOpacity=".22" />
        <path d="M95 351c73-3 104-121 189-137 75-14 89 89 153 95 39 4 57-23 78-52" stroke="#73A9FF" strokeOpacity=".52" strokeDasharray="4 8" />
        <circle cx="302" cy="270" r="150" fill="url(#core)" />
        <circle cx="475" cy="159" r="5" fill="#73A9FF" />
        <circle cx="147" cy="365" r="4" fill="#DCE8F8" />
        <circle cx="408" cy="402" r="3" fill="#73A9FF" fillOpacity=".75" />
        <circle cx="214" cy="137" r="3" fill="#DCE8F8" fillOpacity=".8" />
        <path d="M302 203v134m-67-67h134" stroke="#E8F0FB" strokeOpacity=".14" />
        <circle cx="302" cy="270" r="57" stroke="#73A9FF" strokeOpacity=".26" />
        <circle cx="302" cy="270" r="39" fill="#122941" stroke="#8AB8FF" strokeOpacity=".45" />
        <path d="m288 256 14 14-14 14m26-28-14 28" stroke="#F1F6FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="art-coordinate"><span>BUILD</span><i /> <span>TEST</span><i /> <span>REFINE</span></div>
      <div className="art-caption"><span className="caption-dot" /> SOFTWARE, CLOSE TO THE GROUND</div>
    </div>
  );
}

function WorkArtwork({ kind }: { kind: 'route' | 'code' }) {
  if (kind === 'route') {
    return (
      <svg className="work-artwork" viewBox="0 0 180 132" fill="none" aria-hidden="true">
        <path d="M-10 90c30-10 35-52 70-48 30 3 25 51 58 47 23-3 30-35 66-45" stroke="#73A9FF" strokeOpacity=".8" strokeWidth="1.2" strokeDasharray="3 5" />
        <ellipse cx="91" cy="65" rx="76" ry="39" transform="rotate(-17 91 65)" stroke="#8CA9C8" strokeOpacity=".28" />
        <ellipse cx="91" cy="65" rx="42" ry="69" transform="rotate(41 91 65)" stroke="#8CA9C8" strokeOpacity=".18" />
        <circle cx="60" cy="42" r="3.2" fill="#73A9FF" />
        <circle cx="122" cy="89" r="2.7" fill="#D8E5F5" />
        <circle cx="143" cy="38" r="2.4" fill="#73A9FF" fillOpacity=".55" />
      </svg>
    );
  }
  return (
    <svg className="work-artwork" viewBox="0 0 180 132" fill="none" aria-hidden="true">
      <path d="M56 36 32 66l24 30M124 36l24 30-24 30M103 28 77 104" stroke="#73A9FF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity=".8" />
      <path d="M24 21h132v90H24z" stroke="#8CA9C8" strokeOpacity=".2" />
      <path d="M24 41h132M43 30h.1m8 0h.1m8 0h.1" stroke="#8CA9C8" strokeWidth="1.6" strokeLinecap="round" strokeOpacity=".45" />
      <circle cx="127" cy="77" r="28" fill="#73A9FF" fillOpacity=".045" />
    </svg>
  );
}

function WorkCard({ item }: { item: (typeof work)[number] }) {
  return (
    <article className="work-card">
      <div className="work-card-art"><WorkArtwork kind={item.accent} /><span className="work-number">{item.number}</span></div>
      <div className="work-card-copy">
        <div className="work-meta"><span>{item.eyebrow}</span><span className="meta-dash" /></div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {item.href ? (
          <a className="text-link" href={item.href} target="_blank" rel="noreferrer">
            View project <ArrowIcon diagonal />
          </a>
        ) : (
          <span className="work-note">PROJECT DETAILS TO BE ADDED</span>
        )}
      </div>
    </article>
  );
}

export default function App() {
  const year = new Date().getFullYear();

  return (
    <div className="site-shell min-h-screen bg-[#07111c] text-white">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a href="#top" className="brand" aria-label={`${profile.name}, home`}>
          <Monogram />
          <span className="brand-copy"><strong>{profile.name}</strong><small>DEVELOPER · TESTER</small></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work"><span>01</span> Work</a>
          <a href="#about"><span>02</span> About</a>
          <a href="#contact"><span>03</span> Contact <ArrowIcon diagonal /></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow intro-eyebrow"><span className="eyebrow-line" /> PORTFOLIO / SOFTWARE</p>
            <h1 id="hero-title">Build carefully.<br /><span>Test in context.</span></h1>
            <p className="hero-intro">I’m <strong>{profile.name}</strong> — {profile.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore selected work <ArrowIcon /></a>
              <a className="button button-quiet" href="#contact">Get in touch <ArrowIcon diagonal /></a>
            </div>
            <div className="hero-index"><span>01 / 04</span><span>SCROLL TO EXPLORE</span><span className="index-rule" /></div>
          </div>
          <HeroArtwork />
        </section>

        <div className="discipline-strip" aria-label="Areas of work">
          <div className="strip-inner"><span>FULL-STACK DEVELOPMENT</span><i /><span>LOCAL SOFTWARE TESTING</span><i /><span>TRAVEL &amp; SOFTWARE PROJECTS</span><i /><span className="strip-mark">EM</span></div>
        </div>

        <section className="work-section section-wrap" id="work" aria-labelledby="work-heading">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="section-number">01</span> / SELECTED WORK</p><h2 id="work-heading">Work across<br /><span>two themes.</span></h2></div>
            <p className="section-summary">Travel and software shape this portfolio. Specific project descriptions and working links can be added as they’re ready to share.</p>
          </div>
          <div className="work-grid">{work.map((item) => <WorkCard key={item.number} item={item} />)}</div>
          <div className="work-footnote"><span className="tiny-cross">+</span><span>Case studies, tools and notes can find a home here.</span></div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-heading">
          <div className="about-inner section-wrap">
            <div className="about-stamp"><span>EM</span><i /></div>
            <div className="about-content">
              <p className="eyebrow"><span className="section-number">02</span> / A LITTLE CONTEXT</p>
              <h2 id="about-heading">Curious about<br /><span>how things work.</span></h2>
              <p className="about-copy">{profile.about}</p>
              <div className="role-list" aria-label="Professional roles">
                {profile.roles.map((role, index) => <span className="role-chip" key={role}><span>0{index + 1}</span>{role}</span>)}
              </div>
            </div>
            <aside className="about-aside" aria-label="Working principles">
              <div className="aside-top"><span>WORKING NOTES</span><span>— 03</span></div>
              <p><span>01</span> BUILD</p><p><span>02</span> TEST</p><p><span>03</span> LEARN</p>
              <div className="aside-bottom">GOOD SOFTWARE MEETS THE REAL WORLD.</div>
            </aside>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-heading">
          <div className="contact-heading">
            <p className="eyebrow"><span className="section-number">03</span> / GET IN TOUCH</p>
            <h2 id="contact-heading">Have something<br /><span>in mind?</span></h2>
          </div>
          <div className="contact-panel">
            <p>For a project, a collaboration, or a conversation about software, email and profile links can be added here when ready.</p>
            {contact.email || contact.links.length > 0 ? (
              <div className="contact-links">
                {contact.email && <a className="contact-link" href={`mailto:${contact.email}`}><span>{contact.email}</span><ArrowIcon diagonal /></a>}
                {contact.links.filter((link) => link.href).map((link) => <a className="contact-link" key={link.label} href={link.href} target="_blank" rel="noreferrer"><span>{link.label}</span><ArrowIcon diagonal /></a>)}
              </div>
            ) : (
              <div className="contact-unset"><span className="contact-dot" /><span>Email and profile links can be added here.</span></div>
            )}
          </div>
          <div className="contact-bottomline"><span>ELHAMUDDIN MUKHTARI</span><span>FULL-STACK DEVELOPER / LOCAL SOFTWARE TESTER</span></div>
        </section>
      </main>

      <footer className="site-footer"><a className="footer-brand" href="#top"><Monogram /><span>Back to the beginning</span><ArrowIcon diagonal /></a><span>© {year} {profile.name}</span><span>BUILT WITH CARE</span></footer>
    </div>
  );
}
