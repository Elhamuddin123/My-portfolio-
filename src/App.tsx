import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { caseStudies, contact, pricing, profile, services, skillGroups, work, workProcess } from './content';

type Theme = 'dark' | 'light';

function readInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'dark' || saved === 'light' ? saved : 'light';
  } catch { return 'light'; }
}

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="arrow-icon"><path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 18 18" fill="none" className="arrow-icon"><path d="M3.5 9h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );
}

function Monogram() {
  return <span className="monogram" aria-hidden="true"><svg viewBox="0 0 44 44" fill="none"><circle cx="22" cy="22" r="20.5" stroke="currentColor" strokeOpacity=".5" /><path d="M18.2 13.5h-6.1v17h6.1m-6.1-8.5h5.5m7-8.5h6.1v17h-6.1m0-8.5h5.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /><circle cx="36" cy="34" r="2.2" fill="#315BFF" /></svg></span>;
}

function ThemeIcon({ theme }: { theme: Theme }) {
  return theme === 'dark' ? <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="1.4" /><path d="M10 1.8v2M10 16.2v2M18.2 10h-2M3.8 10h-2m14-5.8-1.4 1.4m-8.8 8.8-1.4 1.4m11.6 0-1.4-1.4m-8.8-8.8L4.2 4.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg> : <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M16.6 12.1A7 7 0 0 1 7.9 3.4a7 7 0 1 0 8.7 8.7Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="m14.5 3 .4 1.1L16 4.5l-1.1.4-.4 1.1-.4-1.1-1.1-.4 1.1-.4.4-1.1Z" fill="currentColor" /></svg>;
}

function HeroPortrait() {
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    const y = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
    event.currentTarget.style.setProperty('--portrait-rotate-x', `${((0.5 - y) * 5).toFixed(2)}deg`);
    event.currentTarget.style.setProperty('--portrait-rotate-y', `${((x - 0.5) * 7).toFixed(2)}deg`);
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
    <div className="hero-visual" data-reveal>
      <div className="hero-orbit orbit-one" aria-hidden="true" /><div className="hero-orbit orbit-two" aria-hidden="true" />
      <div className="portrait-art" onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
        <img className="portrait-image" src={profile.portraitImage} alt={profile.portraitAlt} width="1122" height="1402" loading="eager" fetchPriority="high" decoding="async" />
        <span className="portrait-shine" aria-hidden="true" />
        <span className="portrait-label">KABUL, AFGHANISTAN <i /> DEVELOPER / TESTER</span>
      </div>
      <div className="hero-float-card float-build"><span className="float-symbol">&lt;/&gt;</span><span><small>THINK · BUILD</small><strong>Make it useful.</strong></span></div>
      <div className="hero-float-card float-check"><span className="check-symbol">✓</span><span><small>THEN CHECK</small><strong>Make it clear.</strong></span></div>
      <span className="visual-index">EM—01 <i /> DIGITAL CRAFT</span>
    </div>
  );
}

function ServiceVisual({ index }: { index: number }) {
  const drawings = [
    <><rect x="24" y="8" width="42" height="68" rx="10" /><path d="M39 17h12M40 66h10" /><circle cx="45" cy="58" r="2" /></>,
    <><ellipse cx="45" cy="20" rx="23" ry="9" /><path d="M22 20v13c0 5 10 9 23 9s23-4 23-9V20M22 33v13c0 5 10 9 23 9s23-4 23-9V33" /><ellipse cx="45" cy="46" rx="23" ry="9" /><path d="M22 46v13c0 5 10 9 23 9s23-4 23-9V46" /></>,
    <><rect x="14" y="14" width="62" height="50" rx="6" /><path d="M14 26h62M25 20h.1m8 0h.1m8 0h.1M26 38h17v15H26zM50 38h16m-16 8h16m-16 7h11" /></>,
    <><rect x="12" y="15" width="66" height="48" rx="5" /><path d="M12 27h66M22 21h.1m7 0h.1m7 0h.1M24 40h20m-20 8h35m-35 8h27" /><circle cx="63" cy="49" r="7" /></>,
    <><path d="M20 54c-9 0-12-15-2-19 2-11 18-14 25-5 9-7 23-2 23 9 12 1 12 15 2 15H20Z" /><path d="m31 59 6 6 12-13M53 64h9" /></>,
    <><path d="m58 14 12 12-31 31-15 4 4-15 30-32Z" /><path d="m51 21 12 12M22 68h45" /><circle cx="26" cy="17" r="5" /><circle cx="70" cy="63" r="5" /></>,
    <><path d="m45 9 25 14v29L45 67 20 52V23L45 9Z" /><path d="m20 23 25 15 25-15M45 38v29M32 16l25 15" /></>,
    <><path d="m31 19-17 25 17 24M59 19l17 25-17 24M52 12 38 76" /><circle cx="45" cy="44" r="5" /></>,
    <><circle cx="42" cy="37" r="21" /><path d="m58 53 17 17M33 37l7 7 13-15" /><path d="M18 70h22" /></>,
  ];
  return <div className={`service-visual service-visual-${index + 1}`} aria-hidden="true"><span className="service-visual-glow" /><svg viewBox="0 0 90 84" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{drawings[index % drawings.length]}</svg><span className="visual-spark spark-a" /><span className="visual-spark spark-b" /></div>;
}

function WorkCard({ item, index }: { item: (typeof work)[number]; index: number }) {
  return (
    <article className={`work-card curve-${index % 5}`}>
      <a className="project-screen-link" href={item.href} target="_blank" rel="noreferrer" aria-label={item.previewAlt ? `${item.previewAlt}; open website in a new tab` : `Open ${item.title} website in a new tab`}>
        <div className="browser-frame">
          <div className="browser-bar"><span className="browser-dots"><i /><i /><i /></span><span className="browser-address">{new URL(item.href).hostname}</span><ArrowIcon diagonal /></div>
          {item.previewImage ? <img className="project-preview-image" src={item.previewImage} alt={item.previewAlt ?? `${item.title} website screenshot`} width="893" height="768" loading="lazy" decoding="async" /> : <div className="project-fallback" aria-hidden="true"><span>{item.title}</span><span>PROJECT PREVIEW</span></div>}
          <span className="screen-open">OPEN <ArrowIcon diagonal /></span>
        </div>
      </a>
      <div className="work-card-copy">
        <div className="work-meta"><span>{item.eyebrow}</span><span className="work-number">{item.number}</span></div>
        <h3>{item.title}</h3><p>{item.description}</p>
        {item.technologies?.length ? <div className="project-tech" aria-label={`${item.title} technologies`}>{item.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div> : null}
        <a className="text-link" href={item.href} target="_blank" rel="noreferrer">Visit project <ArrowIcon diagonal /></a>
      </div>
    </article>
  );
}

function projectCategory(item: (typeof work)[number]) { return item.eyebrow.split(' · ')[0]; }
const projectCategories = ['All projects', ...Array.from(new Set(work.map(projectCategory)))];

function App() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState('Copy email');
  const [activeCategory, setActiveCategory] = useState('All projects');
  const [activeServiceIndex, setActiveServiceIndex] = useState<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const year = new Date().getFullYear();
  const linkedin = contact.links.find((link) => link.label === 'LinkedIn');
  const filteredWork = activeCategory === 'All projects' ? work : work.filter((item) => projectCategory(item) === activeCategory);
  const activeService = activeServiceIndex === null ? null : services[activeServiceIndex];
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#101521' : '#f8f8f5');
    try { window.localStorage.setItem('portfolio-theme', theme); } catch { /* The selected theme remains active for this visit. */ }
  }, [theme]);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!targets.length) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      entry.target.classList.remove('is-pending');
      observer.unobserve(entry.target);
    }), { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    targets.forEach((target) => { if (!target.classList.contains('is-revealed')) { target.classList.add('is-pending'); observer.observe(target); } });
    return () => { observer.disconnect(); targets.forEach((target) => target.classList.remove('is-pending')); };
  }, [activeCategory]);

  useEffect(() => { if (carouselRef.current) carouselRef.current.scrollTo({ left: 0, behavior: 'auto' }); }, [activeCategory]);

  const moveCarousel = (direction: -1 | 1) => {
    const track = carouselRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('.work-card');
    track.scrollBy({ left: direction * ((card?.offsetWidth ?? 390) + 25), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  useEffect(() => {
    if (!menuOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      closeMenu();
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [menuOpen]);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(contact.email); setCopyStatus('Copied'); }
    catch { setCopyStatus('Select email above'); }
    window.setTimeout(() => setCopyStatus('Copy email'), 1800);
  };

  const navigation = [['01', 'Work', '#work'], ['02', 'Case Studies', '#case-studies'], ['03', 'Company work', '#company-work'], ['04', 'Services', '#services'], ['05', 'Pricing', '#pricing'], ['06', 'About', '#about'], ['07', 'Process', '#process'], ['08', 'Contact', '#contact']];
  const desktopNavigation = [0, 1, 3, 4, 5, 7].map((index, displayIndex) => [String(displayIndex + 1).padStart(2, '0'), navigation[index][1], navigation[index][2]]);

  return (
    <div className="site-shell min-h-screen" data-theme={theme}>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a href="#top" className="brand" aria-label={`${profile.name}, home`} onClick={closeMenu}><Monogram /><span className="brand-copy"><strong>{profile.name}</strong><small>FULL-STACK · TESTING</small></span></a>
        <nav className="main-nav desktop-nav" aria-label="Main navigation">{desktopNavigation.map(([number, label, href]) => <a href={href} key={href}><span>{number}</span>{label}</a>)}</nav>
        <div className="header-actions"><a className="header-cta" href="#contact">Let’s talk <ArrowIcon diagonal /></a><button className="theme-toggle" type="button" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} aria-pressed={theme === 'dark'} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}><ThemeIcon theme={theme} /></button><button ref={menuButtonRef} type="button" className={`menu-toggle${menuOpen ? ' is-open' : ''}`} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((open) => !open)}><span /><span /></button></div>
        <div id="mobile-menu" className={`mobile-menu${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen} inert={!menuOpen}><nav aria-label="Mobile navigation">{navigation.map(([number, label, href]) => <a href={href} key={href} onClick={closeMenu}><span>{number}</span>{label}<ArrowIcon /></a>)}<a className="mobile-talk" href="#contact" onClick={closeMenu}>Let’s talk <ArrowIcon diagonal /></a></nav></div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow intro-eyebrow"><span className="eyebrow-line" /> KABUL, AFGHANISTAN <span className="availability-dot" /> AVAILABLE FOR WHAT’S NEXT</p>
            <h1 id="hero-title">Good ideas,<br /><span>made real.</span></h1>
            <p className="hero-intro">I’m Elhamuddin Mukhtari—a full-stack developer and software tester who builds practical digital products and helps make them easier to use.</p>
            <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowIcon /></a><a className="button button-quiet" href="#contact">Let’s talk <ArrowIcon diagonal /></a></div>
            <div className="hero-bottomline"><span><b>01</b> BUILD WITH INTENTION</span><i /><span><b>02</b> TEST WITH CARE</span></div>
          </div>
          <HeroPortrait />
          <a className="hero-side-note" href="#services"><span>WHAT I CAN HELP WITH</span><b>Web · Mobile · Systems</b><ArrowIcon /></a>
        </section>

        <div className="discipline-strip" aria-label="Areas of work"><div className="strip-inner"><span>FULL-STACK DEVELOPMENT</span><i /><span>SOFTWARE TESTING</span><i /><span>BUSINESS PLATFORMS</span><i /><span>TRAVEL &amp; DIGITAL PRODUCTS</span><i /><span className="strip-mark">EM—</span></div></div>

        <section className="work-section section-wrap" id="work" aria-labelledby="work-heading">
          <div className="section-heading" data-reveal><div><p className="eyebrow"><span className="section-number">01</span> / SELECTED WORK</p><h2 id="work-heading">A few things<br /><span>made useful.</span></h2></div><p className="section-summary">Projects across travel, food, appointments, business software, and shipping. Slide through the work and open a project to explore.</p></div>
          <div className="work-filter-bar" data-reveal><div className="project-filters" role="group" aria-label="Filter projects by category">{projectCategories.map((category) => { const count = category === 'All projects' ? work.length : work.filter((item) => projectCategory(item) === category).length; return <button className={`project-filter${activeCategory === category ? ' is-active' : ''}`} type="button" key={category} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}><span>{category}</span><span className="project-filter-count">{count}</span></button>; })}</div><div className="carousel-controls"><p className="project-results" role="status" aria-live="polite">{filteredWork.length} {filteredWork.length === 1 ? 'project' : 'projects'}</p><button type="button" aria-label="Scroll projects left" onClick={() => moveCarousel(-1)}><ArrowIcon /></button><button type="button" aria-label="Scroll projects right" onClick={() => moveCarousel(1)}><ArrowIcon /></button></div></div>
          <div className="work-grid" ref={carouselRef} role="region" aria-label="Project image slider" tabIndex={0}>{filteredWork.map((item, index) => <div className="work-reveal" data-reveal key={item.number}><WorkCard item={item} index={index} /></div>)}</div>
          <div className="work-footnote"><span className="tiny-cross">↔</span><span>Drag, scroll, or use the arrows to explore. Project links open in a new tab.</span></div>
        </section>

        <section className="case-studies-section section-wrap" id="case-studies" aria-labelledby="case-studies-heading">
          <div className="section-heading" data-reveal><div><p className="eyebrow"><span className="section-number">02</span> / SELECTED CASE STUDIES</p><h2 id="case-studies-heading">From the brief<br /><span>to the build.</span></h2></div><p className="section-summary">A closer look at three projects: the context, my role, and the technologies provided.</p></div>
          <div className="case-study-list">{caseStudies.map((study, index) => { const project = work.find((item) => item.title === study.projectTitle); if (!project) return null; return <article className={`case-study-card case-study-${index + 1}`} data-reveal key={study.projectTitle}><a className="case-study-art" href={project.href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} website in a new tab`}><div className="case-browser-top"><i /><i /><i /><span>{new URL(project.href).hostname}</span></div><img src={project.previewImage} alt={project.previewAlt ?? `${project.title} project screenshot`} loading="lazy" decoding="async" /><span className="case-study-index">0{index + 1}</span></a><div className="case-study-copy"><p className="eyebrow case-study-label">{project.eyebrow}</p><h3>{study.displayTitle ?? project.title}</h3><div className="case-study-detail"><h4>{project.title === 'PSB ERP' ? 'The context' : 'Project overview'}</h4><p>{study.context}</p></div><div className="case-study-detail"><h4>My role</h4><p>{study.contribution}</p></div>{study.details?.length ? <ul className="case-study-details" aria-label={`${study.displayTitle ?? project.title} included capabilities`}>{study.details.map((detail) => <li key={detail}>{detail}</li>)}</ul> : null}{project.technologies?.length ? <div className="project-tech case-study-tech" aria-label={`${project.title} technologies`}>{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div> : null}<a className="text-link" href={project.href} target="_blank" rel="noreferrer">Explore project <ArrowIcon diagonal /></a></div></article>; })}</div>
        </section>

        <section className="company-work-section section-wrap" id="company-work" aria-labelledby="company-work-heading">
          <div className="section-heading" data-reveal><div><p className="eyebrow"><span className="section-number">03</span> / COMPANY EXPERIENCE</p><h2 id="company-work-heading">A different<br /><span>kind of work.</span></h2></div><p className="section-summary">The examples and capabilities here are PivotalNova company work—not personal client projects. My role: Full Stack Developer and Technology Decision Maker.</p></div>
          <div className="company-role-note" data-reveal><p><strong>My contribution, stated separately:</strong> architecture, APIs, databases, and translating business requirements into technical decisions. No individual contribution to a named example is claimed here.</p></div>
          <div className="company-work-grid"><article className="company-panel" data-reveal><div className="company-art" aria-hidden="true"><div className="company-art-orbit orbit-a" /><div className="company-art-orbit orbit-b" /><span className="company-core">PN<span>·</span></span><span className="company-node node-one">WEB</span><span className="company-node node-two">AI</span><span className="company-node node-three">OPS</span><span className="company-node node-four">SYSTEMS</span></div><p className="eyebrow">PIVOTALNOVA · COMPANY / CLIENT EXAMPLES</p><h3>Selected company work</h3><ul className="company-example-list">{['Golden Life Construction', 'ARC MMA', 'Xponential Construction', 'Accordions by De Vincenzo', 'Quick Moving Services', 'Tmoor Alharmain', 'Fars Development'].map((name) => <li key={name}><span>{name}</span><span className="company-tag">Company work</span></li>)}</ul></article><article className="company-panel ai-panel" data-reveal><div className="ai-orb" aria-hidden="true"><i /><i /><i /><span>AI</span></div><p className="eyebrow">PIVOTALNOVA · COMPANY CAPABILITIES</p><h3>AI &amp; automation</h3><p>Company-described systems include inquiry and customer-support agents, AI reception, scheduling, lead follow-up, and back-office automation.</p><ul className="ai-guardrails"><li>Approval workflows for consequential actions</li><li>Human escalation for uncertain or sensitive requests</li><li>Action logging for operational visibility</li></ul><p className="attribution-note">These are PivotalNova capabilities and demos; my personal implementation contribution to any individual system is not specified.</p></article></div>
        </section>

        <section className="services-section section-wrap" id="services" aria-labelledby="services-heading">
          <div className="section-heading" data-reveal><div><p className="eyebrow"><span className="section-number">04</span> / SERVICES</p><h2 id="services-heading">Let’s make<br /><span>it work.</span></h2></div><p className="section-summary">Practical help across the whole product—from an early idea to a tested, ready-to-use digital tool.</p></div>
          <div className="services-grid">{services.map((service, index) => {
            const isActive = activeServiceIndex === index;
            return <article className={`service-card service-card-${index + 1}${isActive ? ' is-active' : ''}`} data-reveal key={service.title}>
              <div className="service-card-head"><span>{String(index + 1).padStart(2, '0')}</span><span className="service-badge">{index < 3 ? 'PRODUCT' : index < 7 ? 'PLATFORM' : 'ENGINEERING'}</span></div>
              <ServiceVisual index={index} />
              <h3>{service.title}</h3>
              <button className="service-select" type="button" aria-expanded={isActive} aria-controls="service-story" aria-label={`${isActive ? 'Close' : 'Explore'} ${service.title}`} onClick={() => setActiveServiceIndex(isActive ? null : index)}>
                <span>{isActive ? 'Selected' : 'Explore service'}</span><span className="service-select-mark" aria-hidden="true">{isActive ? '−' : '+'}</span>
              </button>
              <span className="service-card-underline" aria-hidden="true" />
            </article>;
          })}</div>
          <div className="service-story-panel" id="service-story" aria-labelledby="service-story-heading" aria-live="polite">
            <div className="service-story-copy" key={activeService?.title ?? 'service-prompt'}>
              <p className="eyebrow"><span className="section-number">{activeServiceIndex === null ? '→' : String(activeServiceIndex + 1).padStart(2, '0')}</span> / A SERVICE, STEP BY STEP</p>
              <h3 id="service-story-heading">{activeService?.title ?? 'A clear path from idea to launch.'}</h3>
              <p>{activeService?.story ?? 'Choose any service above to see how that work can move from a first conversation through to review and launch.'}</p>
              <a className="button button-primary service-story-cta" href="#contact">{activeService ? 'Discuss this service' : 'Start a conversation'} <ArrowIcon diagonal /></a>
            </div>
            <ol className="service-story-steps" aria-label="Typical project steps">{workProcess.map((step, index) => <li key={step.title}><span className="service-step-mark">{String(index + 1).padStart(2, '0')}</span><span className="service-step-title">{step.title}</span></li>)}</ol>
          </div>
          <div className="services-outro" data-reveal><span>Have a project in mind?</span><a href="#contact">Tell me about it <ArrowIcon diagonal /></a></div>
        </section>

        <section className="pricing-section section-wrap" id="pricing" aria-labelledby="pricing-heading"><div className="section-heading" data-reveal><div><p className="eyebrow"><span className="section-number">05</span> / STARTING PRICES</p><h2 id="pricing-heading">A place to start.<br /><span>A scope of its own.</span></h2></div><p className="section-summary">Use these public starting prices as a guide; each project is estimated around its requirements.</p></div><div className="pricing-grid">{pricing.map((item, index) => <article className="pricing-card" data-reveal key={item.title}><div className="pricing-card-top"><span>0{index + 1} / {index === 4 ? 'QA' : 'PROJECT'}</span><span className="price-spark" aria-hidden="true">✳</span></div><p className="price-amount">{item.startingPrice}</p><h3>{item.title}</h3><p>{item.inclusion}</p><a className="text-link" href="#contact">Discuss your project <ArrowIcon /></a></article>)}</div><p className="pricing-note">These are starting prices, not fixed quotes. Every project is scoped individually. Contact me with your goals and requirements for a tailored estimate.</p></section>

        <section className="about-section" id="about" aria-labelledby="about-heading"><div className="about-inner section-wrap" data-reveal><div className="about-art" aria-hidden="true"><div className="about-disc disc-blue" /><div className="about-disc disc-peach" /><div className="about-arc" /><span>BUILT<br />WITH<br /><b>CARE</b></span><i>EM—</i></div><div className="about-content"><p className="eyebrow"><span className="section-number">06</span> / ABOUT ME</p><h2 id="about-heading">Build with care.<br /><span>Test as a user.</span></h2><div className="about-copy">{profile.about.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className="role-list" aria-label="Professional roles">{profile.roles.map((role, index) => <span className="role-chip" key={role}><span>0{index + 1}</span>{role}</span>)}</div><a className="button button-quiet cv-download" href="/CV-2026.pdf" download="Elhamuddin-Mukhtari-CV-2026.pdf">Download CV <svg aria-hidden="true" viewBox="0 0 16 16" fill="none"><path d="M8 2.5v7m0 0 2.7-2.7M8 9.5 5.3 6.8M3 11v2h10v-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg></a></div><aside className="about-aside" aria-label="Working principles"><div className="aside-top"><span>WORKING NOTES</span><span>— 03</span></div><p><span>01</span> BUILD</p><p><span>02</span> TEST</p><p><span>03</span> LEARN</p><div className="aside-bottom">GOOD SOFTWARE MEETS THE REAL WORLD.</div></aside></div></section>

        <section className="process-section section-wrap" id="process" aria-labelledby="process-heading"><div className="section-heading" data-reveal><div><p className="eyebrow"><span className="section-number">07</span> / HOW I WORK</p><h2 id="process-heading">A clear path,<br /><span>step by step.</span></h2></div><p className="section-summary">A straightforward process that keeps goals, scope, and review visible as work moves forward.</p></div><div className="process-grid">{workProcess.map((step, index) => <article className="process-step" data-reveal key={step.title}><div className="process-icon" aria-hidden="true"><span>{['◌', '⌗', '✳', '✓', '↗'][index]}</span></div><span className="process-step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.description}</p>{index < workProcess.length - 1 ? <span className="process-connector" aria-hidden="true">→</span> : null}</article>)}</div></section>

        <section className="skills-section section-wrap" id="skills" aria-labelledby="skills-heading"><div className="section-heading" data-reveal><div><p className="eyebrow"><span className="section-number">08</span> / SKILLS</p><h2 id="skills-heading">Tools of<br /><span>the trade.</span></h2></div><p className="section-summary">A practical range across frontend and backend development, mobile apps, data, testing, and delivery.</p></div><div className="skills-grid" data-reveal>{skillGroups.map((group, index) => <section className={`skill-group skill-group-${index + 1}`} key={group.group} aria-labelledby={`skill-group-${index}`}><div className="skill-group-head"><span>0{index + 1}</span><h3 id={`skill-group-${index}`}>{group.group}</h3><i aria-hidden="true">{['⌘', '⌁', '▯', '◉'][index]}</i></div><ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></section>)}</div></section>

        <section className="contact-section section-wrap" id="contact" aria-labelledby="contact-heading"><div className="contact-art" aria-hidden="true"><div className="contact-orbit" /><div className="contact-sticker"><Monogram /><span>LET’S<br />BUILD</span></div><i className="contact-spark spark-one">✳</i><i className="contact-spark spark-two">+</i></div><div className="contact-heading"><p className="eyebrow"><span className="section-number">09</span> / GET IN TOUCH</p><h2 id="contact-heading">Let’s make<br /><span>something useful.</span></h2><p>Tell me what you’re looking to build. Get in touch about full-stack development, APIs, web or mobile projects, software testing, or remote opportunities.</p><a className="button button-primary" href={`mailto:${contact.email}`}>Start a conversation <ArrowIcon diagonal /></a></div><div className="contact-panel" data-reveal><p className="contact-panel-label">A GOOD PLACE TO BEGIN</p><div className="contact-links"><a className="contact-link" href={`mailto:${contact.email}`}><span>{contact.email}</span><ArrowIcon diagonal /></a>{contact.links.map((link) => <a className="contact-link" key={link.label} href={link.href} target="_blank" rel="noreferrer"><span>{link.label}</span><ArrowIcon diagonal /></a>)}</div><div className="copy-email-row"><button className="copy-email" type="button" onClick={copyEmail} aria-label={copyStatus === 'Copied' ? 'Email copied to clipboard' : `Copy ${contact.email} to clipboard`}><span aria-live="polite">{copyStatus}</span><svg aria-hidden="true" viewBox="0 0 16 16" fill="none"><rect x="5.5" y="2.5" width="8" height="9" rx="1" stroke="currentColor" /><path d="M10.5 13.5h-6a1 1 0 0 1-1-1v-8" stroke="currentColor" strokeLinecap="round" /></svg></button></div></div><div className="contact-bottomline"><span>ELHAMUDDIN MUKHTARI</span><span>FULL-STACK DEVELOPER / LOCAL SOFTWARE TESTER</span><span>KABUL · AFGHANISTAN</span></div></section>
      </main>

      <footer className="site-footer"><a className="footer-brand" href="#top"><Monogram /><span>Back to the beginning</span><ArrowIcon diagonal /></a><nav className="footer-nav" aria-label="Footer navigation"><a href="#work">Work</a><a href="#case-studies">Case Studies</a><a href="#company-work">Company work</a><a href="#services">Services</a><a href="#pricing">Pricing</a><a href="#about">About</a><a href="#contact">Contact</a></nav>{linkedin && <a className="footer-linkedin" href={linkedin.href} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>}<span>© {year} {profile.name}</span></footer>
    </div>
  );
}

export default App;
