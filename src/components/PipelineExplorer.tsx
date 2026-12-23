import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { ER_PIPELINE_STAGES } from '../data/portfolio';

interface PipelineExplorerProps {
  onOpenProject: (id: string) => void;
}

export function PipelineExplorer({ onOpenProject }: PipelineExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stage = ER_PIPELINE_STAGES[activeIndex];

  const handleStep = (delta: number) => {
    setActiveIndex((prev) => (prev + delta + ER_PIPELINE_STAGES.length) % ER_PIPELINE_STAGES.length);
  };

  return (
    <section id="pipeline" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="hof-heading">
            <span className="hof-heading-sans">PIPELINE</span>
            <span className="hof-heading-serif">10M-RECORD ENGINE</span>
          </h2>
          <p className="section-desc">
            Step through the five stages that matched 9.97M noisy records to 1.73M entities for
            the Amazon ML Challenge 2026. Click any stage to inspect the numbers behind it.
          </p>
        </div>

        <div className="pipeline-shell">
          {/* Step progress bar */}
          <div className="pipeline-funnel-meta">
            <span>
              Stage {stage.step} of 0{ER_PIPELINE_STAGES.length}
            </span>
            <span className="mono">{stage.volumeLabel}</span>
          </div>
          <div className="pipeline-funnel-track" aria-hidden="true">
            <motion.div
              className="pipeline-funnel-fill"
              animate={{ width: `${((activeIndex + 1) / ER_PIPELINE_STAGES.length) * 100}%` }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            />
          </div>

          {/* Stage tabs */}
          <div className="pipeline-tabs" role="tablist" aria-label="Entity resolution pipeline stages">
            {ER_PIPELINE_STAGES.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`pipeline-tab ${active ? 'active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  {active && (
                    <motion.span
                      layoutId="pipeline-active-pill"
                      className="pipeline-tab-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="pipeline-tab-content">
                    <span className="pipeline-step-num">{item.step}</span>
                    <span>{item.shortTitle}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active stage panel */}
          <div className="pipeline-stage-window">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="pipeline-stage-grid"
              >
                <div>
                  <h3 className="pipeline-stage-title">{stage.title}</h3>
                  <p className="pipeline-stage-summary">{stage.summary}</p>
                  <div className="pipeline-why">
                    <span className="pipeline-why-label">Why it mattered</span>
                    <p>{stage.whyItMattered}</p>
                  </div>
                  <div className="ledger-tags" style={{ marginTop: 14 }}>
                    {stage.techniques.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pipeline-stage-stat-card">
                  <span className="receipt-kicker" style={{ marginBottom: 8 }}>
                    Stage Receipt
                  </span>
                  <div className="pipeline-stat-value">
                    <span className="mark">{stage.headlineStat}</span>
                  </div>
                  <div className="pipeline-stat-label">{stage.headlineLabel}</div>
                  <div className="pipeline-controls">
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous pipeline stage"
                    >
                      <ArrowLeft size={14} />
                      Prev
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => handleStep(1)}
                      aria-label="Next pipeline stage"
                    >
                      Next
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="pipeline-foot">
            <span className="pipeline-foot-note">
              Byte-for-byte reproducible across Modal (H100), Lightning AI, AWS SageMaker &amp; S3.
            </span>
            <div className="pipeline-foot-links">
              <button
                type="button"
                className="inline-link-btn"
                onClick={() => onOpenProject('amazon-er')}
              >
                Full receipts &amp; caveats <ArrowRight size={13} />
              </button>
              <a
                href="https://github.com/OmTilwar/amazon-ml-challenge-2026-entity-resolution"
                target="_blank"
                rel="noreferrer"
                className="inline-link-btn"
              >
                <Github size={13} /> Repo <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
