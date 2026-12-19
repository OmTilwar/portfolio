import { AMAZON_PROGRESSION, MISSENSE_BENCHMARK } from '../data/portfolio';

export function Benchmarks() {
  const minScore = 0.85;
  const maxScore = 1.0;
  const pct = (value: number) =>
    Math.max(6, ((value - minScore) / (maxScore - minScore)) * 100);

  return (
    <section id="benchmarks" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <span className="section-kicker">Measured Evidence</span>
            <h2 className="section-title">How the numbers moved</h2>
          </div>
          <p className="section-desc">
            Two representative progressions straight from saved evaluations and competition logs.
            Axes start at 0.85 to show differences clearly — exact values appear beside every bar.
          </p>
        </div>

        <div className="charts-grid">
          <div className="chart-card">
            <div className="chart-kicker">Amazon ML Challenge 2026 · Public LB</div>
            <h3 className="chart-title">Macro F0.5 progression (18 iterations)</h3>
            <p className="chart-sub">
              1,732,544 reference entities × 9,969,589 noisy records across US, India &amp; France.
            </p>

            <div className="step-list">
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
                        <div
                          className={`bar-fill ${isFinal ? 'highlight' : ''}`}
                          style={{ width: `${pct(step.score)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="chart-footnote">
              Largest single leaderboard jump: orphan simulation (+0.0043 F0.5). Note: 0.9930 was
              orphan-simulated validation, kept separate from the 0.9837 leaderboard score.
            </p>
          </div>

          <div className="chart-card">
            <div className="chart-kicker">B.Tech Major Project · Time-Travel Test</div>
            <h3 className="chart-title">ClinVar post-2023 AUROC (non-circular)</h3>
            <p className="chart-sub">
              n = 124,139 missense variants first given confident labels after Jan 2023.
            </p>

            <div className="bar-list">
              {MISSENSE_BENCHMARK.map((item) => (
                <div key={item.label} className="bar-item">
                  <div className="bar-labels">
                    <span className={`bar-name ${item.highlight ? 'highlight' : ''}`}>
                      {item.label}
                    </span>
                    <span className={`bar-val ${item.highlight ? 'highlight' : ''}`}>
                      {item.value.toFixed(3)} · {item.sublabel}
                    </span>
                  </div>
                  <div className="bar-track">
                    <div
                      className={`bar-fill ${item.highlight ? 'highlight' : ''}`}
                      style={{ width: `${pct(item.value)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="chart-footnote">
              ClinVar-trained tools (ClinPred, MetaRNN, VARITY) are excluded from the main ranking
              because their training labels overlap with ClinVar.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
