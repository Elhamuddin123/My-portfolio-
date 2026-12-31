import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { caseStudies, contact, pricing, profile, services, skillGroups, work, workProcess } from './content';

type Theme = 'dark' | 'light';

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    return window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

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

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === 'dark' ? (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10 1.8v2M10 16.2v2M18.2 10h-2M3.8 10h-2m14-5.8-1.4 1.4m-8.8 8.8-1.4 1.4m11.6 0-1.4-1.4m-8.8-8.8L4.2 4.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M16.6 12.1A7 7 0 0 1 7.9 3.4a7 7 0 1 0 8.7 8.7Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m14.5 3 .4 1.1L16 4.5l-1.1.4-.4 1.1-.4-1.1-1.1-.4 1.1-.4.4-1.1Z" fill="currentColor" />
    </svg>
  );
}

function HeroPortrait() {
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    event.currentTarget.style.setProperty('--portrait-rotate-x', `${((0.5 - y) * 7).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--portrait-rotate-y', `${((x - 0.5) * 10).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--pointer-x', `${(x * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty('--pointer-y', `${(y * 100).toFixed(1)}%`);
  };

  const resetPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--portrait-rotate-x', '0deg');
    event.currentTarget.style.setProperty('--portrait-rotate-y', '0deg');
    event.currentTarget.style.setProperty('--pointer-x', '50%');
    event.currentTarget.style.setProperty('--pointer-y', '50%');
  };

  return (
    <div className="hero-art portrait-art" onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <img
        className="portrait-image"
        src={profile.portraitImage}
        alt={profile.portraitAlt}
        width="1122"
        height="1402"
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
      <span className="portrait-shine" aria-hidden="true" />
      <div className="art-topline"><span>FIELD NOTES</span><span>FM—001</span></div>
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
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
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

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#07111c' : '#f4f7fb');
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Keep the selected theme for this visit when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (targets.length === 0) return;
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        entry.target.classList.remove('is-pending');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    targets.forEach((target) => {
      if (target.classList.contains('is-revealed')) return;
      target.classList.add('is-pending');
      revealObserver.observe(target);
    });
    return () => {
      revealObserver.disconnect();
      targets.forEach((target) => target.classList.remove('is-pending'));
    };
  }, [activeCategory]);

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
    <div className="site-shell min-h-screen" data-theme={theme}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a href="#top" className="brand" aria-label={`${profile.name}, home`} onClick={closeMenu}>
          <Monogram />
          <span className="brand-copy"><strong>{profile.name}</strong><small>DEVELOPER · TESTER</small></span>
        </a>
        <nav className="main-nav desktop-nav" aria-label="Main navigation">
          <a href="#work"><span>01</span> Work</a>
          <a href="#case-studies"><span>02</span> Case Studies</a>
          <a href="#company-work"><span>03</span> Company work</a>
          <a href="#services"><span>04</span> Services</a>
          <a href="#pricing"><span>05</span> Pricing</a>
          <a href="#about"><span>06</span> About</a>
          <a href="#process"><span>07</span> Process</a>
          <a href="#contact"><span>08</span> Contact</a>
        </nav>
        <a className="header-cta" href="#contact">Let’s talk <ArrowIcon diagonal /></a>
        <div className="header-controls">
          <button
            className="theme-toggle"
            type="button"
            aria-label="Toggle light theme"
            aria-pressed={theme === 'light'}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
          >
            <ThemeIcon theme={theme} />
          </button>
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
        </div>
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
            <a href="#case-studies" onClick={closeMenu}><span>02</span> Case Studies <ArrowIcon /></a>
            <a href="#company-work" onClick={closeMenu}><span>03</span> Company work <ArrowIcon /></a>
            <a href="#services" onClick={closeMenu}><span>04</span> Services <ArrowIcon /></a>
            <a href="#pricing" onClick={closeMenu}><span>05</span> Pricing <ArrowIcon /></a>
            <a href="#about" onClick={closeMenu}><span>06</span> About <ArrowIcon /></a>
            <a href="#process" onClick={closeMenu}><span>07</span> How I work <ArrowIcon /></a>
            <a href="#contact" onClick={closeMenu}><span>08</span> Contact <ArrowIcon /></a>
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
            <div className="hero-index"><span>01 / 09</span><span>SCROLL TO EXPLORE</span><span className="index-rule" /></div>
          </div>
          <HeroPortrait />
        </section>

        <div className="discipline-strip" aria-label="Areas of work">
          <div className="strip-inner"><span>FULL-STACK DEVELOPMENT</span><i /><span>LOCAL SOFTWARE TESTING</span><i /><span>TRAVEL &amp; SOFTWARE PROJECTS</span><i /><span className="strip-mark">EM</span></div>
        </div>

        <section className="work-section section-wrap" id="work" aria-labelledby="work-heading">
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow"><span className="section-number">01</span> / SELECTED WORK</p><h2 id="work-heading">Projects built<br /><span>for the real world.</span></h2></div>
            <p className="section-summary">A selection of work across travel, food, appointments, business software, and shipping. Each project is described on the information provided.</p>
          </div>
          <div className="work-filter-bar" data-reveal>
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
          <div className="work-grid">{filteredWork.map((item) => <div className="work-reveal" data-reveal key={item.number}><WorkCard item={item} /></div>)}</div>
          <div className="work-footnote"><span className="tiny-cross">+</span><span>Project links open in a new tab.</span></div>
        </section>

        <section className="case-studies-section section-wrap" id="case-studies" aria-labelledby="case-studies-heading">
          <div className="section-heading case-studies-heading" data-reveal>
            <div><p className="eyebrow"><span className="section-number">02</span> / SELECTED CASE STUDIES</p><h2 id="case-studies-heading">A closer look at<br /><span>the work.</span></h2></div>
            <p className="section-summary">Three projects, my role, and the technologies supplied for each. No unverified metrics or results.</p>
          </div>
          <div className="case-study-list">
            {caseStudies.map((study, index) => {
              const project = work.find((item) => item.title === study.projectTitle);
              if (!project) return null;
              return (
                <article className="case-study-card" data-reveal key={study.projectTitle}>
                  <a className="case-study-art" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} website in a new tab`}>
                    <img src={project.previewImage} alt={project.previewAlt ?? `${project.title} project`} loading="lazy" decoding="async" />
                    <span>{String(index + 1).padStart(2, '0')}</span>
                  </a>
                  <div className="case-study-copy">
                    <p className="eyebrow case-study-label">{project.eyebrow}</p>
                    <h3>{study.displayTitle ?? project.title}</h3>
                    <div className="case-study-detail">
                      <h4>{project.title === 'PSB ERP' ? 'The challenge' : 'Project overview'}</h4>
                      <p>{study.context}</p>
                    </div>
                    <div className="case-study-detail">
                      <h4>My role</h4>
                      <p>{study.contribution}</p>
                    </div>
                    {study.details?.length ? (
                      <ul className="case-study-details" aria-label={`${study.displayTitle ?? project.title} included capabilities`}>
                        {study.details.map((detail) => <li key={detail}>{detail}</li>)}
                      </ul>
                    ) : null}
                    {project.technologies?.length ? <div className="project-tech case-study-tech" aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div> : null}
                    <a className="text-link" href={project.href} target="_blank" rel="noreferrer">View project <ArrowIcon diagonal /></a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="company-work-section section-wrap" id="company-work" aria-labelledby="company-work-heading">
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow"><span className="section-number">03</span> / COMPANY EXPERIENCE</p><h2 id="company-work-heading">Work at<br /><span>PivotalNova.</span></h2></div>
            <p className="section-summary">The examples and capabilities below are PivotalNova company work—not personal client projects. My role: Full Stack Developer and Technology Decision Maker.</p>
          </div>
          <div className="company-role-note" data-reveal>
            <p><strong>My contribution, stated separately:</strong> architecture, APIs, databases, and translating business requirements into technical decisions. No individual contribution to a named example is claimed here.</p>
          </div>
          <div className="company-work-grid">
            <article className="company-panel" data-reveal>
              <p className="eyebrow">PIVOTALNOVA · COMPANY / CLIENT EXAMPLES</p>
              <h3>Selected company work</h3>
              <ul className="company-example-list">
                {['Golden Life Construction', 'ARC MMA', 'Xponential Construction', 'Accordions by De Vincenzo', 'Quick Moving Services', 'Tmoor Alharmain', 'Fars Development'].map((name) => <li key={name}><span>{name}</span><span className="company-tag">Company work</span></li>)}
              </ul>
            </article>
            <article className="company-panel ai-panel" data-reveal>
              <p className="eyebrow">PIVOTALNOVA · COMPANY CAPABILITIES</p>
              <h3>AI &amp; automation</h3>
              <p>Company-described systems include inquiry and customer-support agents, AI reception, scheduling, lead follow-up, and back-office automation.</p>
              <ul className="ai-guardrails">
                <li>Approval workflows for consequential actions</li>
                <li>Human escalation for uncertain or sensitive requests</li>
                <li>Action logging for operational visibility</li>
              </ul>
              <p className="attribution-note">These are PivotalNova capabilities and demos; my personal implementation contribution to any individual system is not specified.</p>
            </article>
          </div>
        </section>

        <section className="services-section section-wrap" id="services" aria-labelledby="services-heading">
          <div className="section-heading services-heading" data-reveal>
            <div><p className="eyebrow"><span className="section-number">04</span> / SERVICES</p><h2 id="services-heading">Services I can<br /><span>help with.</span></h2></div>
            <p className="section-summary">Services I offer to clients across mobile, web, databases, delivery, and design.</p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <article className="service-card" data-reveal key={service.title}>
                <div className="service-card-top"><span>{String(index + 1).padStart(2, '0')}</span><span className="service-card-rule" aria-hidden="true" /></div>
                <h3>{service.title}</h3>
              </article>
            ))}
          </div>
          <div className="services-outro" data-reveal><span>Have a project in mind?</span><a href="#contact">Let’s talk <ArrowIcon diagonal /></a></div>
        </section>

        <section className="pricing-section section-wrap" id="pricing" aria-labelledby="pricing-heading">
          <div className="section-heading pricing-heading" data-reveal>
            <div><p className="eyebrow"><span className="section-number">05</span> / STARTING PRICES</p><h2 id="pricing-heading">Clear starting points.<br /><span>Scoped to your project.</span></h2></div>
            <p className="section-summary">A guide to starting costs. Tell me what you need and I’ll scope a tailored estimate.</p>
          </div>
          <div className="pricing-grid">
            {pricing.map((item, index) => (
              <article className="pricing-card" data-reveal key={item.title}>
                <div className="pricing-card-top"><span>{String(index + 1).padStart(2, '0')}</span><span>{item.startingPrice}</span></div>
                <h3>{item.title}</h3>
                <p>{item.inclusion}</p>
                <a className="text-link" href="#contact">Discuss your project <ArrowIcon /></a>
              </article>
            ))}
          </div>
          <p className="pricing-note">These are starting prices, not fixed quotes. Every project is scoped individually. Contact me with your goals and requirements for a tailored estimate.</p>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-heading">
          <div className="about-inner section-wrap" data-reveal>
            <div className="about-stamp"><span>EM</span><i /></div>
            <div className="about-content">
              <p className="eyebrow"><span className="section-number">06</span> / ABOUT ME</p>
              <h2 id="about-heading">Build with care.<br /><span>Test as a user.</span></h2>
              <div className="about-copy">{profile.about.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              <div className="role-list" aria-label="Professional roles">
                {profile.roles.map((role, index) => <span className="role-chip" key={role}><span>0{index + 1}</span>{role}</span>)}
              </div>
              <a className="button button-quiet cv-download" href="/CV-2026.pdf" download="Elhamuddin-Mukhtari-CV-2026.pdf">
                Download CV
                <svg aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="M8 2.5v7m0 0 2.7-2.7M8 9.5 5.3 6.8M3 11v2h10v-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </div>
            <aside className="about-aside" aria-label="Working principles">
              <div className="aside-top"><span>WORKING NOTES</span><span>— 03</span></div>
              <p><span>01</span> BUILD</p><p><span>02</span> TEST</p><p><span>03</span> LEARN</p>
              <div className="aside-bottom">GOOD SOFTWARE MEETS THE REAL WORLD.</div>
            </aside>
          </div>
        </section>

        <section className="process-section section-wrap" id="process" aria-labelledby="process-heading">
          <div className="section-heading process-heading" data-reveal>
            <div><p className="eyebrow"><span className="section-number">07</span> / HOW I WORK</p><h2 id="process-heading">A clear path from<br /><span>idea to launch.</span></h2></div>
            <p className="section-summary">A straightforward process that keeps the goals, scope, and review visible as the work moves forward.</p>
          </div>
          <div className="process-grid">
            {workProcess.map((step, index) => (
              <article className="process-step" data-reveal key={step.title}>
                <span className="process-step-number">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills" aria-labelledby="skills-heading">
          <div className="section-heading skills-heading">
            <div><p className="eyebrow"><span className="section-number">08</span> / SKILLS</p><h2 id="skills-heading">Tools of<br /><span>the trade.</span></h2></div>
            <p className="section-summary">A practical range across frontend and backend development, mobile apps, data, testing, and delivery.</p>
          </div>
          <div className="skills-grid" data-reveal>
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
            <p className="eyebrow"><span className="section-number">09</span> / GET IN TOUCH</p>
            <h2 id="contact-heading">Let’s make<br /><span>something useful.</span></h2>
          </div>
          <div className="contact-panel" data-reveal>
            <p>Tell me what you’re looking to build. Get in touch about full-stack development, APIs, web or mobile projects, software testing, or remote opportunities.</p>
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
        <nav className="footer-nav" aria-label="Footer navigation"><a href="#work">Work</a><a href="#case-studies">Case Studies</a><a href="#company-work">Company work</a><a href="#services">Services</a><a href="#pricing">Pricing</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
        {linkedin && <a className="footer-linkedin" href={linkedin.href} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>}
        <span>© {year} {profile.name}</span>
      </footer>
    </div>
  );
}

export default App;
