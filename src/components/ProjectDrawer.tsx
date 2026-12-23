import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Copy,
  Github,
  X,
} from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectDrawerProps {
  project: Project | null;
  allProjects: Project[];
  onClose: () => void;
  onSelectProject: (project: Project) => void;
  onCopy: (text: string, label: string) => void;
}

export function ProjectDrawer({
  project,
  allProjects,
  onClose,
  onSelectProject,
  onCopy,
}: ProjectDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const currentIndex = project
    ? allProjects.findIndex((p) => p.id === project.id)
    : -1;

  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
  }, [project?.id]);

  const navigate = (delta: number) => {
    if (currentIndex === -1 || allProjects.length === 0) return;
    const nextIdx = (currentIndex + delta + allProjects.length) % allProjects.length;
    onSelectProject(allProjects[nextIdx]);
  };

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') navigate(1);
      else if (e.key === 'ArrowLeft') navigate(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const prevProject =
    currentIndex >= 0
      ? allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length]
      : null;
  const nextProject =
    currentIndex >= 0
      ? allProjects[(currentIndex + 1) % allProjects.length]
      : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            className="drawer-panel"
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-top">
              <div>
                <div className="drawer-sub">
                  {project.shortTitle} · {project.year} ·{' '}
                  <span className="mono">
                    {currentIndex + 1}/{allProjects.length}
                  </span>
                </div>
                <h3 id="drawer-project-title" className="drawer-title">
                  {project.name}
                </h3>
                {project.teamNote && <div className="drawer-sub">{project.teamNote}</div>}
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={onClose}
                aria-label="Close project details"
              >
                <X size={16} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                <div className="drawer-hero-metric">
                  <div>
                    <div className="metric-head">
                      <span className="metric-value mark">{project.headlineMetric}</span>
                      <span className="metric-unit">{project.headlineUnit}</span>
                    </div>
                    <div className="metric-context" style={{ marginTop: 6 }}>
                      {project.headlineContext}
                    </div>
                  </div>

                  {project.github && (
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="icon-btn"
                        title="Copy repository URL"
                        aria-label="Copy repository URL"
                        onClick={() => onCopy(project.github!, 'Repo URL copied')}
                      >
                        <Copy size={14} />
                      </button>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                      >
                        <Github size={15} />
                        View Repo
                        <ArrowUpRight size={14} />
                      </a>
                    </div>
                  )}
                </div>

                <section className="drawer-section">
                  <h4>Problem</h4>
                  <p>{project.problem}</p>
                </section>

                <section className="drawer-section">
                  <h4>How It Was Built</h4>
                  <ul className="drawer-list">
                    {project.architecture.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ul>
                </section>

                <section className="drawer-section">
                  <h4>Receipts &amp; Measurements</h4>
                  {project.receipts.map((receipt, idx) => (
                    <div key={idx} className="receipt-item">
                      <div className="receipt-item-top">
                        <span className="receipt-item-label">
                          {receipt.label}
                          <span className={`status-tag ${receipt.status}`}>
                            {receipt.status === 'verified'
                              ? 'saved artifact'
                              : 'logged / stated'}
                          </span>
                        </span>
                        <span className="receipt-item-val">{receipt.value}</span>
                      </div>
                      <p className="receipt-item-detail">{receipt.detail}</p>
                    </div>
                  ))}
                </section>

                <section className="drawer-section">
                  <h4>Stack</h4>
                  <div className="ledger-tags">
                    {project.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                <div className="caveat-box">
                  <strong>Honest caveat</strong>
                  {project.honestCaveat}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Keyboard-friendly prev / next switcher */}
            {prevProject && nextProject && (
              <div className="drawer-nav">
                <button
                  type="button"
                  className="drawer-nav-btn"
                  onClick={() => onSelectProject(prevProject)}
                >
                  <ArrowLeft size={14} />
                  <div>
                    <small>Previous (←)</small>
                    <strong>{prevProject.name}</strong>
                  </div>
                </button>
                <button
                  type="button"
                  className="drawer-nav-btn align-right"
                  onClick={() => onSelectProject(nextProject)}
                >
                  <div>
                    <small>Next (→)</small>
                    <strong>{nextProject.name}</strong>
                  </div>
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
