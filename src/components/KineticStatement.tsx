import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

const LINES = [
  [
    { text: 'BUILDING ', accent: false },
    { text: 'RETRIEVAL', accent: true },
    { text: ' SYSTEMS,', accent: false },
  ],
  [
    { text: 'SHIPPING FOR ', accent: false },
    { text: 'SCALE', accent: true },
    { text: ',', accent: false },
  ],
  [{ text: 'SHOWING HOW EVERY', accent: false }],
  [{ text: 'NUMBER WAS MEASURED.', accent: false }],
  [
    { text: 'VERIFIED ', accent: true },
    { text: 'CODE IN', accent: false },
  ],
  [{ text: 'PYTHON, TS & C++.', accent: false }],
];

export function KineticStatement() {
  return (
    <section className="manifesto-band" aria-label="Engineering manifesto">
      <div className="container manifesto-inner">
        <span className="manifesto-kicker mono">OM TILWAR · IIIT NAGPUR &rsquo;27</span>
        <h2 className="manifesto-heading">
          {LINES.map((segments, i) => (
            <motion.span
              key={i}
              className="manifesto-line"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: i * 0.055, ease: EASE }}
            >
              {segments.map((seg, j) =>
                seg.accent ? (
                  <span key={j} className="manifesto-accent">
                    {seg.text}
                  </span>
                ) : (
                  <span key={j}>{seg.text}</span>
                )
              )}
            </motion.span>
          ))}
        </h2>
      </div>
    </section>
  );
}
