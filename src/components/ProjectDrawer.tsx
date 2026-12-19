import { useEffect } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={onClose}
    >
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-top">
          <div>
            <div className="drawer-sub">
              {project.shortTitle} · {project.year}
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
                    {receipt.status === 'verified' ? 'saved artifact' : 'logged / stated'}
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
      </div>
    </div>
  );
}
