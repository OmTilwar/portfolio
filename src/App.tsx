import { type MouseEvent, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Lenis from 'lenis';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import {
  ARCHIVE_PROJECTS,
  EXPERIENCE,
  FAMILIAR_SKILLS,
  FEATURED_PROJECTS,
  HERO_RECEIPTS,
  PROFILE,
  RECOGNITION,
  SKILLS,
  type Project,
  type ProjectCategory,
} from './data/portfolio';
import { Header } from './components/Header';
import { LoaderScreen } from './components/LoaderScreen';
import { CustomCursor } from './components/CustomCursor';
import { FullMenu } from './components/FullMenu';
import { TopoBackdrop } from './components/TopoBackdrop';
import { KineticMarquee } from './components/KineticMarquee';
import { KineticStatement } from './components/KineticStatement';
import { Magnetic } from './components/Magnetic';
import { LiveClock } from './components/LiveClock';
import { PipelineExplorer } from './components/PipelineExplorer';
import { NavaaArchToggle } from './components/NavaaArchToggle';
import { Benchmarks } from './components/Benchmarks';
import { ProjectDrawer } from './components/ProjectDrawer';
import { CommandPalette } from './components/CommandPalette';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'LLM & Agents',
  'Retrieval & Ranking',
  'Computer Vision',
  'Bio & Tabular ML',
  'Voice & Audio',
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [heroReceiptIdx, setHeroReceiptIdx] = useState(0);
  const [commandOpen, setCommandOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [easterEggFlash, setEasterEggFlash] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);

  const allProjects = useMemo(
    () => [...FEATURED_PROJECTS, ...ARCHIVE_PROJECTS],
    []
  );

  // Lenis smooth momentum scrolling (like landonorris.com), respecting reduced motion
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onAnchorClick = (e: Event) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      if (href === '#top') {
        e.preventDefault();
        lenis.scrollTo(0);
        return;
      }
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -64 });
    };
    document.addEventListener('click', onAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchorClick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis smooth scrolling whenever any overlay/drawer/menu is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject || commandOpen || menuOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject, commandOpen, menuOpen]);

  // Lando-inspired subtle keyboard easter egg: type "receipts"
  useEffect(() => {
    let buffer = '';
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey) return;
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-8);
      if (buffer === 'receipts') {
        buffer = '';
        setEasterEggFlash(true);
        setToast('RECEIPTS MODE · EVERY NUMBER VERIFIED');
        window.setTimeout(() => setEasterEggFlash(false), 1200);
        window.setTimeout(() => setToast(null), 2600);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const scrollToSection = (href: string) => {
    if (href === '#top') {
      if (lenisRef.current) {
        lenisRef.current.start();
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    const target = document.querySelector(href) as HTMLElement | null;
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2000);
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch {
      showToast('Copy unavailable');
    }
  };

  const handleSpotlightMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty('--mx', `${x}px`);
    e.currentTarget.style.setProperty('--my', `${y}px`);
  };

  const openProjectById = (id: string) => {
    const found = allProjects.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  };

  const filteredFeatured = useMemo(() => {
    if (activeCategory === 'All') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const activeReceipt = HERO_RECEIPTS[heroReceiptIdx];

  return (
    <MotionConfig reducedMotion="user">
      <LoaderScreen />
      <CustomCursor />
      <FullMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToSection}
      />

      {/* Subtle corner HUD brackets (motorsport telemetry framing) */}
      <div className={`hud-frame ${easterEggFlash ? 'hud-flash' : ''}`} aria-hidden="true">
        <span className="hud-tl" />
        <span className="hud-tr" />
        <span className="hud-bl" />
        <span className="hud-br" />
      </div>

      <div id="top">
        <Header
          onOpenCommand={() => setCommandOpen(true)}
          onOpenMenu={() => setMenuOpen(true)}
        />

        <main>
          {/* Hero */}
          <section className="hero">
            <TopoBackdrop />
            <div className="container hero-grid hero-foreground">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              >
                <div className="eyebrow">
                  <span className="status-pulse" aria-hidden="true" />
                  <span>{PROFILE.targeting}</span>
                </div>

                <h1 className="hero-title">{PROFILE.displayName}</h1>
                <p className="hero-subtitle">
                  ML &amp; AI <em className="editorial-italic">engineer.</em>{' '}
                  <span style={{ color: 'var(--muted)' }}>IIIT Nagpur &rsquo;27</span>
                </p>
                <p className="hero-bio">{PROFILE.bio}</p>

                <div className="hero-actions">
                  <Magnetic>
                    <a href="#work" className="btn btn-primary">
                      See selected work
                      <ArrowRight size={15} />
                    </a>
                  </Magnetic>
                  <Magnetic strength={0.18}>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn"
                    >
                      <Github size={15} />
                      GitHub
                    </a>
                  </Magnetic>
                  <Magnetic strength={0.18}>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="btn"
                    >
                      <Linkedin size={15} />
                      LinkedIn
                    </a>
                  </Magnetic>
                  <Magnetic strength={0.18}>
                    <a
                      href={PROFILE.ieee}
                      target="_blank"
                      rel="noreferrer"
                      className="btn"
                    >
                      <BookOpen size={15} />
                      IEEE Paper
                    </a>
                  </Magnetic>
                </div>
              </motion.div>

              {/* Interactive Flagship Receipt Deck */}
              <motion.aside
                className="hero-receipt spotlight-surface"
                onMouseMove={handleSpotlightMove}
                aria-label="Headline receipts"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
              >
                <div className="receipt-switcher" role="tablist" aria-label="Choose flagship receipt">
                  {HERO_RECEIPTS.map((rec, idx) => {
                    const active = idx === heroReceiptIdx;
                    return (
                      <button
                        key={rec.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`receipt-tab ${active ? 'active' : ''}`}
                        onClick={() => setHeroReceiptIdx(idx)}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-receipt-pill"
                            className="receipt-tab-bg"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          />
                        )}
                        <span className="receipt-tab-label">{rec.tabLabel}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeReceipt.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: EASE_OUT }}
                  >
                    <div className="receipt-kicker">
                      <span>{activeReceipt.kicker}</span>
                      <span>{activeReceipt.year}</span>
                    </div>
                    <div className="hero-metric-row">
                      <span className="hero-metric-num mark mark-animated">
                        {activeReceipt.metric}
                      </span>
                      <span className="hero-metric-unit">{activeReceipt.unit}</span>
                    </div>
                    <p className="hero-receipt-evidence">{activeReceipt.evidence}</p>
                    <div className="hero-stats-strip">
                      {activeReceipt.stats.map((st) => (
                        <div key={st.label} className="mini-stat">
                          <strong>{st.value}</strong>
                          <span>{st.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="receipt-foot-row">
                      {activeReceipt.targetProjectId ? (
                        <button
                          type="button"
                          className="inline-link-btn"
                          onClick={() => openProjectById(activeReceipt.targetProjectId!)}
                        >
                          Open receipts <ArrowRight size={13} />
                        </button>
                      ) : (
                        <a href={activeReceipt.targetHref} className="inline-link-btn">
                          Inspect architecture <ArrowRight size={13} />
                        </a>
                      )}
                      <span className="receipt-counter mono">
                        0{heroReceiptIdx + 1} / 0{HERO_RECEIPTS.length}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.aside>
            </div>
          </section>

          {/* Velocity-reactive telemetry marquee (Lando-inspired pacing band) */}
          <KineticMarquee />

          {/* Experience */}
          <section id="experience" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <span className="section-kicker">Experience</span>
                  <h2 className="section-title">Where I&rsquo;ve shipped</h2>
                </div>
                <p className="section-desc">
                  Recent freelance LLM engineering and applied computer-vision research. Toggle
                  the Navaa architecture diff to compare before and after the November rebuild.
                </p>
              </div>

              <div className="exp-list">
                {EXPERIENCE.map((exp, idx) => (
                  <motion.article
                    key={exp.id}
                    className="exp-card spotlight-surface"
                    onMouseMove={handleSpotlightMove}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT }}
                  >
                    <div className="exp-top">
                      <div>
                        <h3 className="exp-role">
                          {exp.role},{' '}
                          <span className="exp-company">{exp.company}</span>
                        </h3>
                        <div className="exp-meta">
                          <span>{exp.dates}</span>
                          <span>·</span>
                          <span>{exp.location}</span>
                          {exp.product && (
                            <>
                              <span>·</span>
                              <span>{exp.product}</span>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="exp-badge-metric">
                        <strong className="mark">{exp.highlightMetric}</strong>
                        <span>{exp.highlightUnit}</span>
                      </div>
                    </div>

                    <p className="exp-summary">{exp.summary}</p>

                    {exp.id === 'design-stencil' && <NavaaArchToggle />}

                    <ul className="exp-points">
                      {exp.points.map((pt, i) => (
                        <li key={i} className="exp-point">
                          <span>{pt.text}</span>
                          {pt.metric && (
                            <span className="exp-point-metric">{pt.metric}</span>
                          )}
                        </li>
                      ))}
                    </ul>

                    <div className="exp-footer">
                      <div className="ledger-tags">
                        {exp.stack.map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <p className="exp-note">{exp.note}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive 10M-Scale Pipeline Explorer */}
          <PipelineExplorer onOpenProject={openProjectById} />

          {/* Scroll-scrubbed kinetic statement (landonorris-style opposing typography) */}
          <KineticStatement />

          {/* Selected Work */}
          <section id="work" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <span className="section-kicker">Selected Work</span>
                  <h2 className="section-title">Projects, with the receipts</h2>
                </div>
                <p className="section-desc">
                  Click any row to open its case-study drawer. Use <kbd className="inline-kbd">←</kbd>{' '}
                  <kbd className="inline-kbd">→</kbd> inside the drawer to flip through all 13 repos.
                </p>
              </div>

              <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
                {CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`filter-pill ${active ? 'active' : ''}`}
                      onClick={() => setActiveCategory(category)}
                    >
                      {active && (
                        <motion.span
                          layoutId="work-filter-pill"
                          className="filter-pill-bg"
                          transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                        />
                      )}
                      <span className="filter-pill-label">{category}</span>
                    </button>
                  );
                })}
              </div>

              <motion.div layout className="showcase-grid">
                <AnimatePresence mode="popLayout">
                  {filteredFeatured.map((project, idx) => {
                    const num = String(idx + 1).padStart(2, '0');
                    const isFlagship = idx === 0 && activeCategory === 'All';
                    return (
                      <motion.button
                        key={project.id}
                        type="button"
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        viewport={{ once: true, amount: 0.12 }}
                        transition={{ duration: 0.3, delay: idx * 0.04, ease: EASE_OUT }}
                        className={`showcase-card spotlight-surface ${isFlagship ? 'showcase-wide' : ''}`}
                        onMouseMove={handleSpotlightMove}
                        onClick={() => setSelectedProject(project)}
                      >
                        <span className="showcase-ghost-num" aria-hidden="true">
                          {num}
                        </span>
                        <div className="showcase-top">
                          <span className="showcase-index mono">
                            {num} / {project.year}
                          </span>
                          <span className="showcase-sub">{project.shortTitle}</span>
                        </div>

                        <div className="showcase-body">
                          <div className="showcase-info">
                            <h3 className="showcase-name">{project.name}</h3>
                            <p className="showcase-tagline">{project.tagline}</p>
                            <div className="ledger-tags">
                              {project.stack.slice(0, isFlagship ? 6 : 4).map((tech) => (
                                <span key={tech} className="tag">
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="showcase-metric-block">
                            <div className="metric-head">
                              <span className="metric-value mark">{project.headlineMetric}</span>
                              <span className="metric-unit">{project.headlineUnit}</span>
                            </div>
                            <div className="metric-context">{project.headlineContext}</div>
                            <p className="metric-evidence">{project.evidenceSummary}</p>
                          </div>
                        </div>

                        <div className="showcase-foot">
                          <span className="ledger-action">
                            Open receipts &amp; caveats{' '}
                            <ArrowRight size={13} className="ledger-arrow" />
                          </span>
                          <ArrowUpRight size={15} className="archive-arrow" />
                        </div>
                      </motion.button>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* Interactive Benchmark Lab */}
          <Benchmarks />

          {/* Also Built */}
          <section className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <span className="section-kicker">Archive</span>
                  <h2 className="section-title">Also built</h2>
                </div>
                <p className="section-desc">
                  Robotics drivers, generative photography, SQL forecasting, speech ETL, and VLM
                  evaluation tools on public GitHub.
                </p>
              </div>

              <div className="archive-grid">
                {ARCHIVE_PROJECTS.map((project, idx) => (
                  <motion.button
                    key={project.id}
                    type="button"
                    className="archive-card spotlight-surface"
                    onMouseMove={handleSpotlightMove}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE_OUT }}
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="archive-top">
                      <h3 className="archive-name">{project.name}</h3>
                      <span className="archive-metric">
                        {project.headlineMetric} {project.headlineUnit}
                      </span>
                    </div>
                    <p className="archive-desc">{project.tagline}</p>
                    <div className="archive-foot">
                      <div className="ledger-tags">
                        {project.stack.slice(0, 4).map((tech) => (
                          <span key={tech} className="tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight size={14} className="archive-arrow" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </section>

          {/* Recognition & Open Source */}
          <section id="recognition" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <span className="section-kicker">Recognition &amp; Open Source</span>
                  <h2 className="section-title">Papers, competitions &amp; PRs</h2>
                </div>
              </div>

              <div className="rec-list">
                {RECOGNITION.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    className="rec-row"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_OUT }}
                  >
                    <div className="rec-badge">
                      <span className="mark">{item.badge}</span>
                    </div>
                    <div>
                      <h3 className="rec-title">{item.title}</h3>
                      <p className="rec-detail">{item.detail}</p>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="rec-link"
                        >
                          {item.linkLabel} <ArrowUpRight size={12} />
                        </a>
                      )}
                    </div>
                    <div className="rec-meta">{item.meta}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <span className="section-kicker">Toolkit</span>
                  <h2 className="section-title">What I actually build with</h2>
                </div>
                <p className="section-desc">
                  Tools I&rsquo;ve shipped projects or PRs in. Exposure-only technologies are
                  listed separately below.
                </p>
              </div>

              <div className="skills-table">
                {SKILLS.map((group) => (
                  <div key={group.area} className="skill-row">
                    <div className="skill-area">{group.area}</div>
                    <div className="skill-items">
                      {group.items.map((item) => (
                        <span key={item} className="skill-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="familiar-box">
                <strong>Exposure / Familiar only:</strong> {FAMILIAR_SKILLS.join(' · ')}. Listed
                honestly here rather than claimed as production project work.
              </div>
            </div>
          </section>

          {/* Education */}
          <section className="section">
            <div className="container">
              <div className="section-header">
                <div>
                  <span className="section-kicker">Education</span>
                  <h2 className="section-title">Academic background</h2>
                </div>
              </div>

              <div className="edu-card spotlight-surface" onMouseMove={handleSpotlightMove}>
                <div>
                  <h3 className="edu-school">{PROFILE.institution}</h3>
                  <p className="edu-degree">
                    {PROFILE.degree} · {PROFILE.dates}
                  </p>
                  <div className="ledger-tags">
                    {PROFILE.coursework.map((course) => (
                      <span key={course} className="tag">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="edu-gpa">
                  <strong className="mark">{PROFILE.cgpa}</strong>
                  <span>CGPA / 10.0</span>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Full-bleed inverted acid-lime CTA banner (landonorris signature finish) */}
        <section className="lime-cta-band">
          <div className="container lime-cta-inner">
            <div>
              <span className="lime-cta-kicker mono">NEXT STEP · 2027</span>
              <h2 className="lime-cta-title">
                LET&rsquo;S BUILD <em className="editorial-italic">something real.</em>
              </h2>
            </div>
            <div className="lime-cta-actions">
              <Magnetic>
                <button
                  type="button"
                  className="btn-carbon"
                  data-cursor="COPY"
                  onClick={() => handleCopy(PROFILE.email, 'Email copied to clipboard')}
                >
                  <Mail size={15} />
                  {PROFILE.email}
                </button>
              </Magnetic>
              <Magnetic strength={0.18}>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-carbon-ghost"
                  data-cursor="VIEW"
                >
                  <Github size={15} />
                  GitHub
                  <ArrowUpRight size={14} />
                </a>
              </Magnetic>
            </div>
          </div>
        </section>

        {/* Footer / Contact */}
        <footer id="contact" className="footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <span className="section-kicker">Get in touch</span>
                <h2 className="footer-heading">
                  Building retrieval, agents, or ML systems? Let&rsquo;s talk.
                </h2>
                <p className="section-desc">
                  {PROFILE.targeting}. Happy to open any public repository and walk through how
                  the numbers were measured.
                </p>
              </div>

              <div className="contact-links">
                <button
                  type="button"
                  className="contact-link"
                  onClick={() => handleCopy(PROFILE.email, 'Email copied to clipboard')}
                  style={{ width: '100%' }}
                >
                  <span className="contact-link-left">
                    <Mail size={16} />
                    <span>Email</span>
                  </span>
                  <span
                    className="contact-link-right"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                  >
                    {PROFILE.email}
                    <Copy size={12} />
                  </span>
                </button>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="contact-link"
                >
                  <span className="contact-link-left">
                    <Phone size={16} />
                    <span>Phone</span>
                  </span>
                  <span className="contact-link-right">{PROFILE.phone}</span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link"
                >
                  <span className="contact-link-left">
                    <Github size={16} />
                    <span>GitHub</span>
                  </span>
                  <span className="contact-link-right">@OmTilwar</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link"
                >
                  <span className="contact-link-left">
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                  </span>
                  <span className="contact-link-right">/in/omtilwar</span>
                </a>
              </div>
            </div>

            <div className="footer-bottom">
              <LiveClock />
              <span>
                Press <kbd className="inline-kbd">⌘K</kbd> anywhere to jump · Every number links
                to its receipt.
              </span>
            </div>

            <motion.div
              className="footer-wordmark"
              aria-hidden="true"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
            >
              OM TILWAR
            </motion.div>
          </div>
        </footer>

        <ProjectDrawer
          project={selectedProject}
          allProjects={allProjects}
          onClose={() => setSelectedProject(null)}
          onSelectProject={setSelectedProject}
          onCopy={handleCopy}
        />

        <CommandPalette
          open={commandOpen}
          onOpenChange={setCommandOpen}
          onSelectProject={setSelectedProject}
          onCopy={handleCopy}
        />

        <AnimatePresence>
          {toast && (
            <div className="toast-wrap" role="status" aria-live="polite">
              <motion.div
                className="toast"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              >
                <Check size={14} />
                <span>{toast}</span>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
