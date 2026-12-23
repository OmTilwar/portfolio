import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AMAZON_GAINS,
  AMAZON_PROGRESSION,
  MISSENSE_BENCHMARK,
  MISSENSE_VIEWS,
} from '../data/portfolio';

export function Benchmarks() {
  const [amazonMode, setAmazonMode] = useState<'progression' | 'gains'>('progression');
  const [missenseId, setMissenseId] = useState<string>(MISSENSE_VIEWS[0].id);
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);

  const view = MISSENSE_VIEWS.find((v) => v.id === missenseId) ?? MISSENSE_VIEWS[0];
  const pct = (value: number, min: number, max: number) =>
    Math.min(100, Math.max(4, ((value - min) / (max - min)) * 100));

  // Keep reference to default benchmark export cleanly for any future reuse
  void MISSENSE_BENCHMARK;

  return (
    <section id="benchmarks" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="hof-heading">
            <span className="hof-heading-sans">BENCHMARKS</span>
            <span className="hof-heading-serif">PROVEN NUMBERS</span>
          </h2>
          <p className="section-desc">
            Switch metrics below to inspect saved evaluation splits — including the honest
            calibration-drift negative result where probabilities went over-confident over time.
          </p>
        </div>

        <div className="charts-grid">
          {/* Amazon ER interactive chart */}
          <div className="chart-card">
            <div className="chart-top-row">
              <div className="chart-kicker">Amazon ML Challenge 2026</div>
              <div className="seg-control compact" role="tablist" aria-label="Amazon ER chart mode">
                {(['progression', 'gains'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={amazonMode === mode}
                    className={`seg-btn ${amazonMode === mode ? 'active' : ''}`}
                    onClick={() => setAmazonMode(mode)}
                  >
                    {amazonMode === mode && (
                      <motion.span
                        layoutId="amazon-chart-pill"
                        className="seg-bg"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      />
                    )}
                    <span className="seg-label">
                      {mode === 'progression' ? 'Progression' : 'Key gains'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <h3 className="chart-title">
              {amazonMode === 'progression'
                ? 'Macro F0.5 progression (18 iterations)'
                : 'Single-factor evidence & ablations'}
            </h3>
            <p className="chart-sub">
              1,732,544 reference entities × 9,969,589 noisy records across US, India &amp; France.
            </p>

            <AnimatePresence mode="wait">
              {amazonMode === 'progression' ? (
                <motion.div
                  key="progression"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="step-list"
                >
                  {AMAZON_PROGRESSION.map((step, i) => {
                    const isFinal = i === AMAZON_PROGRESSION.length - 1;
                    return (
                      <div key={step.stage} className="step-item">
                        <div className="step-score">
                          <span className={isFinal ? 'mark' : ''}>
                            {step.score.toFixed(isFinal ? 4 : 3)}
                          </span>
                        </div>
                        <div>
                          <div className="step-meta">
                            <strong>{step.stage}</strong>
                            <span>{step.note}</span>
                          </div>
                          <div className="bar-track">
                            <motion.div
                              className={`bar-fill ${isFinal ? 'highlight' : ''}`}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${pct(step.score, 0.85, 1.0)}%` }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{ type: 'spring', stiffness: 140, damping: 24, delay: i * 0.05 }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="gains"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="gains-list"
                >
                  {AMAZON_GAINS.map((g) => (
                    <div key={g.label} className="gain-row">
                      <div>
                        <strong>{g.label}</strong>
                        <span>{g.note}</span>
                      </div>
                      <div className="gain-right">
                        <span className="mark mono">{g.delta}</span>
                        <small>{g.metric}</small>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <p className="chart-footnote">
              Orphan-simulated validation reached 0.9930 — kept strictly separate from the 0.9837
              public leaderboard score. Axis starts at 0.85.
            </p>
          </div>

          {/* Missense Pathogenicity interactive chart */}
          <div className="chart-card">
            <div className="chart-kicker">{view.kicker}</div>
            <h3 className="chart-title">{view.title}</h3>
            <p className="chart-sub">{view.subtitle}</p>

            <div className="chart-tabs" role="tablist" aria-label="Missense evaluation metric">
              {MISSENSE_VIEWS.map((tab) => {
                const active = tab.id === missenseId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`mini-tab ${active ? 'active' : ''}`}
                    onClick={() => setMissenseId(tab.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="missense-tab-pill"
                        className="mini-tab-bg"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      />
                    )}
                    <span className="mini-tab-label">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={view.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="bar-list"
              >
                {view.items.map((item, idx) => {
                  const isHovered = hoveredBar === `${view.id}-${item.label}`;
                  return (
                    <div
                      key={item.label}
                      className={`bar-item ${isHovered ? 'hovered' : ''}`}
                      onMouseEnter={() => setHoveredBar(`${view.id}-${item.label}`)}
                      onMouseLeave={() => setHoveredBar(null)}
                    >
                      <div className="bar-labels">
                        <span className={`bar-name ${item.highlight ? 'highlight' : ''}`}>
                          {item.label}
                        </span>
                        <span className={`bar-val ${item.highlight ? 'highlight' : ''}`}>
                          {item.value.toFixed(3)} · {item.note}
                        </span>
                      </div>
                      <div className="bar-track">
                        <motion.div
                          className={`bar-fill ${item.highlight ? 'highlight' : ''}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct(item.value, view.min, view.max)}%` }}
                          transition={{
                            type: 'spring',
                            stiffness: 180,
                            damping: 26,
                            delay: idx * 0.03,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            <p className="chart-footnote">
              {view.footnote} (Axis: {view.min.toFixed(2)}–{view.max.toFixed(2)}
              {!view.higherIsBetter ? ' · lower is better' : ''}.)
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
