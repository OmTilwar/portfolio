import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const TICKER_ITEMS = [
  '0.9837 MACRO F0.5',
  'RANK 724 · AMAZON ML 2026',
  '46 MERGED PRS · NAVAA',
  '0.987 CLINVAR AUROC',
  'IEEE XPLORE · APR 2026',
  '3× HACKATHON WINNER',
  '97.9% ERROR CATCH RATE',
  '9.97M × 1.73M ENTITIES',
  '7TH / 800+ · E-YANTRA',
  '<30 MS EDGE LATENCY',
];

function wrap(min: number, max: number, v: number) {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
}

export function KineticMarquee() {
  const baseX = useMotionValue(0);
  const paused = useRef(false);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1400], [0, 4.5], {
    clamp: false,
  });
  const directionFactor = useRef(1);

  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (paused.current) return;
    let moveBy = directionFactor.current * -2.2 * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * Math.min(Math.abs(vf), 4);
    baseX.set(baseX.get() + moveBy);
  });

  const rendered = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="marquee-band"
      aria-label="Verified career telemetry ticker"
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
      <motion.div className="marquee-track" style={{ x }}>
        {rendered.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span className="marquee-dot" aria-hidden="true" />
            <span>{item}</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
