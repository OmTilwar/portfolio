import { useEffect, useMemo, useState } from 'react';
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
  PROFILE,
  RECOGNITION,
  SKILLS,
  type Project,
  type ProjectCategory,
} from './data/portfolio';
import { Header } from './components/Header';
import { Benchmarks } from './components/Benchmarks';
import { ProjectDrawer } from './components/ProjectDrawer';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'LLM & Agents',
  'Retrieval & Ranking',
  'Computer Vision',
  'Bio & Tabular ML',
  'Voice & Audio',
];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const attr = document.documentElement.getAttribute('data-theme');
    return attr === 'dark' ? 'dark' : 'light';
  });
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('om-theme', theme);
    } catch {
      // ignore storage restrictions
    }
  }, [theme]);

  const filteredFeatured = useMemo(() => {
    if (activeCategory === 'All') return FEATURED_PROJECTS;
    return FEATURED_PROJECTS.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div id="top">
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main>
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="eyebrow">
                <span className="status-pulse" aria-hidden="true" />
                <span>{PROFILE.targeting}</span>
              </div>

              <h1 className="hero-title">{PROFILE.displayName}</h1>
              <p className="hero-subtitle">
                {PROFILE.role} · <span style={{ color: 'var(--muted)' }}>IIIT Nagpur &rsquo;27</span>
              </p>
              <p className="hero-bio">{PROFILE.bio}</p>

              <div className="hero-actions">
                <a href="#work" className="btn btn-primary">
                  See selected work
                  <ArrowRight size={15} />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  <Github size={15} />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  <Linkedin size={15} />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.ieee}
                  target="_blank"
                  rel="noreferrer"
                  className="btn"
                >
                  <BookOpen size={15} />
                  IEEE Paper
                </a>
              </div>
            </div>

            <aside className="hero-receipt" aria-label="Headline result">
              <div className="receipt-kicker">
                <span>Flagship Receipt</span>
                <span>2026</span>
              </div>
              <div className="hero-metric-row">
                <span className="hero-metric-num mark">{PROFILE.heroMetric}</span>
                <span className="hero-metric-unit">{PROFILE.heroUnit}</span>
              </div>
              <p className="hero-receipt-evidence">{PROFILE.heroEvidence}</p>
              <div className="hero-stats-strip">
                <div className="mini-stat">
                  <strong>46 PRs</strong>
                  <span>Navaa (Design Stencil)</span>
                </div>
                <div className="mini-stat">
                  <strong>3×</strong>
                  <span>Hackathon wins</span>
                </div>
                <div className="mini-stat">
                  <strong>{PROFILE.cgpa}</strong>
                  <span>CGPA · IIITN</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">Experience</span>
                <h2 className="section-title">Where I&rsquo;ve shipped</h2>
              </div>
              <p className="section-desc">
                Recent freelance LLM engineering and applied computer-vision research.
              </p>
            </div>

            <div className="exp-list">
              {EXPERIENCE.map((exp) => (
                <article key={exp.id} className="exp-card">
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

                  <ul className="exp-points">
                    {exp.points.map((pt, idx) => (
                      <li key={idx} className="exp-point">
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
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-kicker">Selected Work</span>
                <h2 className="section-title">Projects, with the receipts</h2>
              </div>
              <p className="section-desc">
                Click any row to open the architecture breakdown, verification status, and honest
                caveats for that result.
              </p>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects by domain">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`filter-pill ${activeCategory === category ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="ledger">
              {filteredFeatured.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="ledger-row"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="ledger-left">
                    <div className="ledger-title-line">
                      <h3 className="ledger-name">{project.name}</h3>
                      <span className="ledger-subtitle">{project.shortTitle}</span>
                    </div>
                    <p className="ledger-tagline">{project.tagline}</p>
                    <div className="ledger-tags">
                      {project.stack.slice(0, 6).map((tech) => (
                        <span key={tech} className="tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="ledger-right">
                    <div className="metric-head">
                      <span className="metric-value mark">{project.headlineMetric}</span>
                      <span className="metric-unit">{project.headlineUnit}</span>
                    </div>
                    <div className="metric-context">{project.headlineContext}</div>
                    <p className="metric-evidence">{project.evidenceSummary}</p>
                    <span className="ledger-action">
                      Read architecture &amp; caveats <ArrowRight size={13} />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Visual Benchmarks */}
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
              {ARCHIVE_PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="archive-card"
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
                    <ArrowUpRight size={14} color="var(--muted)" />
                  </div>
                </button>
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
              {RECOGNITION.map((item) => (
                <div key={item.title} className="rec-row">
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
                </div>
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
                Tools I&rsquo;ve shipped projects or PRs in. Exposure-only technologies are listed
                separately below.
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

            <div className="edu-card">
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
                {PROFILE.targeting}. Happy to open any public repository and walk through how the
                numbers were measured.
              </p>
            </div>

            <div className="contact-links">
              <button
                type="button"
                className="contact-link"
                onClick={handleCopyEmail}
                style={{ width: '100%' }}
              >
                <span className="contact-link-left">
                  {copiedEmail ? <Check size={16} /> : <Mail size={16} />}
                  <span>
                    Email
                    {copiedEmail && <span className="copy-toast">copied</span>}
                  </span>
                </span>
                <span className="contact-link-right" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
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
            <span>{PROFILE.name} · IIIT Nagpur</span>
            <span>Every headline number links to the code or log behind it.</span>
          </div>
        </div>
      </footer>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
