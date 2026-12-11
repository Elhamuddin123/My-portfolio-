import { useRef, useState } from 'react';
import { contact, profile, skillGroups, work } from './content';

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
          <pattern id="dot-grid" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#91A6BA" fillOpacity=".26" /></pattern>
          <linearGradient id="orbit-stroke" x1="88" y1="97" x2="516" y2="445" gradientUnits="userSpaceOnUse"><stop stopColor="#73A9FF" stopOpacity=".75" /><stop offset="1" stopColor="#73A9FF" stopOpacity=".08" /></linearGradient>
          <radialGradient id="core" cx="0" cy="0" r="1" gradientTransform="matrix(0 144 -144 0 296 266)" gradientUnits="userSpaceOnUse"><stop stopColor="#244872" stopOpacity=".72" /><stop offset="1" stopColor="#11243A" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="600" height="540" fill="url(#dot-grid)" />
        <ellipse cx="302" cy="270" rx="199" ry="116" transform="rotate(-26 302 270)" stroke="url(#orbit-stroke)" />
        <ellipse cx="302" cy="270" rx="155" ry="214" transform="rotate(40 302 270)" stroke="#7699BE" strokeOpacity=".22" />
        <path d="M95 351c73-3 104-121 189-137 75-14 89 89 153 95 39 4 57-23 78-52" stroke="#73A9FF" strokeOpacity=".52" strokeDasharray="4 8" />
        <circle cx="302" cy="270" r="150" fill="url(#core)" />
        <circle cx="475" cy="159" r="5" fill="#73A9FF" /><circle cx="147" cy="365" r="4" fill="#DCE8F8" /><circle cx="408" cy="402" r="3" fill="#73A9FF" fillOpacity=".75" /><circle cx="214" cy="137" r="3" fill="#DCE8F8" fillOpacity=".8" />
        <path d="M302 203v134m-67-67h134" stroke="#E8F0FB" strokeOpacity=".14" />
        <circle cx="302" cy="270" r="57" stroke="#73A9FF" strokeOpacity=".26" /><circle cx="302" cy="270" r="39" fill="#122941" stroke="#8AB8FF" strokeOpacity=".45" />
        <path d="m288 256 14 14-14 14m26-28-14 28" stroke="#F1F6FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div className="art-coordinate"><span>BUILD</span><i /><span>TEST</span><i /><span>REFINE</span></div>
      <div className="art-caption"><span className="caption-dot" /> SOFTWARE, CLOSE TO THE GROUND</div>
    </div>
  );
}

function WorkArtwork({ kind }: { kind: 'route' | 'code' }) {
  return kind === 'route' ? (
    <svg className="work-artwork" viewBox="0 0 180 132" fill="none" aria-hidden="true">
      <path d="M-10 90c30-10 35-52 70-48 30 3 25 51 58 47 23-3 30-35 66-45" stroke="#73A9FF" strokeOpacity=".8" strokeWidth="1.2" strokeDasharray="3 5" />
      <ellipse cx="91" cy="65" rx="76" ry="39" transform="rotate(-17 91 65)" stroke="#8CA9C8" strokeOpacity=".28" />
      <ellipse cx="91" cy="65" rx="42" ry="69" transform="rotate(41 91 65)" stroke="#8CA9C8" strokeOpacity=".18" />
      <circle cx="60" cy="42" r="3.2" fill="#73A9FF" /><circle cx="122" cy="89" r="2.7" fill="#D8E5F5" /><circle cx="143" cy="38" r="2.4" fill="#73A9FF" fillOpacity=".55" />
    </svg>
  ) : (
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
      <a
        className={`work-card-art project-preview${item.previewImage ? '' : ' is-illustrated'}`}
        href={item.href}
        target="_blank"
        rel="noreferrer"
        aria-label={item.previewAlt ? `${item.previewAlt}; open website in a new tab` : `Open ${item.title} website in a new tab`}
      >
        {item.previewImage ? (
          <img
            className="project-preview-image"
            src={item.previewImage}
            alt={item.previewAlt ?? `${item.title} website screenshot`}
            width="893"
            height="768"
            loading="lazy"
            decoding="async"
          />
        ) : <WorkArtwork kind={item.accent} />}
        <span className="work-number" aria-hidden="true">{item.number}</span>
        <span className="project-preview-cta" aria-hidden="true">VISIT WEBSITE <ArrowIcon diagonal /></span>
      </a>
      <div className="work-card-copy">
        <div className="work-meta"><span>{item.eyebrow}</span><span className="meta-dash" /></div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        {item.technologies?.length ? <div className="project-tech" aria-label={`${item.title} technologies`}>{item.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div> : null}
        <a className="text-link" href={item.href} target="_blank" rel="noreferrer" aria-label={`View ${item.title}`}>
          View project <ArrowIcon diagonal />
        </a>
      </div>
    </article>
  );
}

function projectCategory(item: (typeof work)[number]) {
  return item.eyebrow.split(' · ')[0];
}

const projectCategories = ['All projects', ...Array.from(new Set(work.map(projectCategory)))];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState('Copy email');
  const [activeCategory, setActiveCategory] = useState('All projects');
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const year = new Date().getFullYear();
  const linkedin = contact.links.find((link) => link.label === 'LinkedIn');
  const filteredWork = activeCategory === 'All projects'
    ? work
    : work.filter((item) => projectCategory(item) === activeCategory);
  const closeMenu = () => setMenuOpen(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Select email above');
    }
    window.setTimeout(() => setCopyStatus('Copy email'), 1800);
  };

  return (
    <div className="site-shell min-h-screen bg-[#07111c] text-white">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a href="#top" className="brand" aria-label={`${profile.name}, home`} onClick={closeMenu}>
          <Monogram />
          <span className="brand-copy"><strong>{profile.name}</strong><small>DEVELOPER · TESTER</small></span>
        </a>
        <nav className="main-nav desktop-nav" aria-label="Main navigation">
          <a href="#work"><span>01</span> Work</a>
          <a href="#about"><span>02</span> About</a>
          <a href="#contact"><span>03</span> Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Let’s talk <ArrowIcon diagonal /></a>
        <button
          ref={menuButtonRef}
          type="button"
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <div
          id="mobile-menu"
          className={`mobile-menu${menuOpen ? ' is-open' : ''}`}
          aria-hidden={!menuOpen}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              closeMenu();
              menuButtonRef.current?.focus();
            }
          }}
        >
          <nav aria-label="Mobile navigation">
            <a href="#work" onClick={closeMenu}><span>01</span> Work <ArrowIcon /></a>
            <a href="#about" onClick={closeMenu}><span>02</span> About <ArrowIcon /></a>
            <a href="#contact" onClick={closeMenu}><span>03</span> Contact <ArrowIcon /></a>
            <a className="mobile-talk" href="#contact" onClick={closeMenu}>Let’s talk <ArrowIcon diagonal /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow intro-eyebrow"><span className="eyebrow-line" /> FULL-STACK DEVELOPER · SOFTWARE TESTER</p>
            <h1 id="hero-title">I build useful digital products—and make them work better.</h1>
            <p className="hero-intro">{profile.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore my work <ArrowIcon /></a>
              <a className="button button-quiet" href="#contact">Contact me <ArrowIcon diagonal /></a>
            </div>
            <p className="availability"><span className="availability-dot" />{profile.availability}</p>
            <div className="hero-index"><span>01 / 05</span><span>SCROLL TO EXPLORE</span><span className="index-rule" /></div>
          </div>
          <HeroArtwork />
        </section>

        <div className="discipline-strip" aria-label="Areas of work">
          <div className="strip-inner"><span>FULL-STACK DEVELOPMENT</span><i /><span>LOCAL SOFTWARE TESTING</span><i /><span>TRAVEL &amp; SOFTWARE PROJECTS</span><i /><span className="strip-mark">EM</span></div>
        </div>

        <section className="work-section section-wrap" id="work" aria-labelledby="work-heading">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="section-number">01</span> / SELECTED WORK</p><h2 id="work-heading">Projects built<br /><span>for the real world.</span></h2></div>
            <p className="section-summary">A selection of work across travel, food, appointments, business software, and shipping. Each project is described on the information provided.</p>
          </div>
          <div className="work-filter-bar">
            <div className="project-filters" role="group" aria-label="Filter projects by category">
              {projectCategories.map((category) => {
                const count = category === 'All projects'
                  ? work.length
                  : work.filter((item) => projectCategory(item) === category).length;
                return (
                  <button
                    className={`project-filter${activeCategory === category ? ' is-active' : ''}`}
                    type="button"
                    key={category}
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    <span>{category}</span><span className="project-filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
            <p className="project-results" role="status" aria-live="polite">Showing {filteredWork.length} of {work.length} projects</p>
          </div>
          <div className="work-grid">{filteredWork.map((item) => <WorkCard key={item.number} item={item} />)}</div>
          <div className="work-footnote"><span className="tiny-cross">+</span><span>Project links open in a new tab.</span></div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-heading">
          <div className="about-inner section-wrap">
            <div className="about-stamp"><span>EM</span><i /></div>
            <div className="about-content">
              <p className="eyebrow"><span className="section-number">02</span> / A LITTLE CONTEXT</p>
              <h2 id="about-heading">Build with care.<br /><span>Test as a user.</span></h2>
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

        <section className="skills-section section-wrap" id="skills" aria-labelledby="skills-heading">
          <div className="section-heading skills-heading">
            <div><p className="eyebrow"><span className="section-number">03</span> / SKILLS</p><h2 id="skills-heading">Tools of<br /><span>the trade.</span></h2></div>
            <p className="section-summary">A practical range across frontend and backend development, mobile apps, data, testing, and delivery.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <section className="skill-group" key={group.group} aria-labelledby={`skill-group-${index}`}>
                <div className="skill-group-head"><span>0{index + 1}</span><h3 id={`skill-group-${index}`}>{group.group}</h3></div>
                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </section>
            ))}
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-heading">
          <div className="contact-heading">
            <p className="eyebrow"><span className="section-number">04</span> / GET IN TOUCH</p>
            <h2 id="contact-heading">Let’s make<br /><span>something useful.</span></h2>
          </div>
          <div className="contact-panel">
            <p>Get in touch to discuss full-stack development, web or mobile projects, software testing, or remote opportunities.</p>
            <div className="contact-links">
              <a className="contact-link" href={`mailto:${contact.email}`}><span>{contact.email}</span><ArrowIcon diagonal /></a>
              {contact.links.map((link) => <a className="contact-link" key={link.label} href={link.href} target="_blank" rel="noreferrer"><span>{link.label}</span><ArrowIcon diagonal /></a>)}
            </div>
            <div className="copy-email-row">
              <button className="copy-email" type="button" onClick={copyEmail} aria-label={copyStatus === 'Copied' ? 'Email copied to clipboard' : `Copy ${contact.email} to clipboard`}>
                <span aria-live="polite">{copyStatus}</span>
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="none"><rect x="5.5" y="2.5" width="8" height="9" rx="1" stroke="currentColor" /><path d="M10.5 13.5h-6a1 1 0 0 1-1-1v-8" stroke="currentColor" strokeLinecap="round" /></svg>
              </button>
            </div>
          </div>
          <div className="contact-bottomline"><span>ELHAMUDDIN MUKHTARI</span><span>FULL-STACK DEVELOPER / LOCAL SOFTWARE TESTER</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top"><Monogram /><span>Back to the beginning</span><ArrowIcon diagonal /></a>
        <nav className="footer-nav" aria-label="Footer navigation"><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        {linkedin && <a className="footer-linkedin" href={linkedin.href} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>}
        <span>© {year} {profile.name}</span>
      </footer>
    </div>
  );
}

export default App;
