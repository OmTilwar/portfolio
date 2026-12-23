import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function KineticStatement() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ['2%', '-14%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-12%', '4%']);

  return (
    <section ref={ref} className="kinetic-band" aria-hidden="true">
      <motion.div className="kinetic-row" style={{ x: x1 }}>
        <span>RETRIEVAL</span>
        <em className="kinetic-italic">systems</em>
        <span className="kinetic-sep" />
        <span>LLM AGENTS</span>
        <em className="kinetic-italic">shipped</em>
        <span className="kinetic-sep" />
        <span>VISION ML</span>
      </motion.div>

      <motion.div className="kinetic-row kinetic-row-outline" style={{ x: x2 }}>
        <span>MEASURED</span>
        <span className="kinetic-sep" />
        <span>VERIFIED</span>
        <span className="kinetic-sep" />
        <span>REPRODUCIBLE</span>
        <span className="kinetic-sep" />
        <span>ZERO FLUFF</span>
        <span className="kinetic-sep" />
        <span>MEASURED</span>
      </motion.div>
    </section>
  );
}
