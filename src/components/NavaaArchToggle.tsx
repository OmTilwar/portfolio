import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { NAVAA_ARCH_MODES } from '../data/portfolio';

export function NavaaArchToggle() {
  const [mode, setMode] = useState<'oct' | 'nov'>('nov');
  const data = NAVAA_ARCH_MODES[mode];

  return (
    <div className="arch-widget">
      <div className="arch-widget-head">
        <div>
          <span className="arch-kicker">Architecture diff</span>
          <div className="arch-subtitle">{data.subtitle}</div>
        </div>

        <div className="seg-control" role="tablist" aria-label="Navaa architecture version">
          {(['oct', 'nov'] as const).map((key) => {
            const active = mode === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={active}
                className={`seg-btn ${active ? 'active' : ''}`}
                onClick={() => setMode(key)}
              >
                {active && (
                  <motion.span
                    layoutId="navaa-arch-pill"
                    className="seg-bg"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  />
                )}
                <span className="seg-label">{NAVAA_ARCH_MODES[key].label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="arch-flow">
            {data.flow.map((node, i) => (
              <div key={node.label} className="arch-flow-wrap">
                <div className={`arch-node ${node.emphasis ? 'emphasis' : ''}`}>
                  <strong>{node.label}</strong>
                  <span>{node.detail}</span>
                </div>
                {i < data.flow.length - 1 && (
                  <ArrowRight size={14} className="arch-arrow" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <div className="arch-stats">
            {data.stats.map((st) => (
              <div key={st.label} className="arch-stat">
                <strong>{st.value}</strong>
                <span>{st.label}</span>
              </div>
            ))}
          </div>

          <p className="arch-summary">{data.summary}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
