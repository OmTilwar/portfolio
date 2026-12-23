import { motion, useScroll, useTransform } from 'framer-motion';

const CONTOURS = [
  'M-80 420 C 180 310, 340 500, 610 380 S 1060 210, 1520 340',
  'M-80 370 C 200 250, 360 440, 640 320 S 1080 160, 1520 290',
  'M-80 320 C 220 200, 390 385, 670 265 S 1100 110, 1520 235',
  'M-80 265 C 245 145, 420 330, 700 205 S 1120 60, 1520 180',
  'M-80 480 C 170 375, 330 560, 600 445 S 1050 280, 1520 400',
  'M-80 540 C 160 445, 320 615, 595 505 S 1045 340, 1520 465',
];

export function TopoBackdrop() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 76]);
  const rotate = useTransform(scrollY, [0, 900], [0, 56]);

  return (
    <div className="topo-backdrop" aria-hidden="true">
      <motion.svg
        className="topo-svg"
        style={{ y }}
        viewBox="0 0 1440 640"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        {CONTOURS.map((d, i) => (
          <motion.path
            key={i}
            d={d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
        <ellipse cx="1160" cy="240" rx="260" ry="150" transform="rotate(-12 1160 240)" />
        <ellipse cx="1160" cy="240" rx="190" ry="108" transform="rotate(-12 1160 240)" />
        <ellipse cx="1160" cy="240" rx="122" ry="68" transform="rotate(-12 1160 240)" />
        <ellipse cx="1160" cy="240" rx="60" ry="32" transform="rotate(-12 1160 240)" />
      </motion.svg>

      {/* Oversized ghost Measured Ring rotating smoothly with scroll */}
      <motion.svg
        className="hero-ghost-ring"
        style={{ rotate }}
        viewBox="0 0 256 256"
        fill="none"
      >
        <path
          fill="currentColor"
          d="M 128 40 V 82 A 46 46 0 1 0 174 128 H 216 A 88 88 0 1 1 128 40 Z"
        />
        <rect fill="var(--mark-strong)" x="166" y="40" width="50" height="50" rx="7" opacity="0.5" />
      </motion.svg>
    </div>
  );
}
