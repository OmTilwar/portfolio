import { motion } from 'framer-motion';

interface OmSignatureProps {
  className?: string;
  animateDraw?: boolean;
  /** Controlled 0..1 progress so the loader counter stays locked 1:1 with the pen stroke */
  progress?: number;
  strokeWidth?: number;
}

const EASE_PEN = [0.22, 1, 0.36, 1] as const;

function segmentProgress(p: number, start: number, end: number) {
  if (p <= start) return 0;
  if (p >= end) return 1;
  return (p - start) / (end - start);
}

export function OmSignature({
  className,
  animateDraw = false,
  progress,
  strokeWidth = 9.5,
}: OmSignatureProps) {
  const controlled = typeof progress === 'number';

  const pathProps = (
    start: number,
    end: number,
    delay: number,
    duration: number
  ) => {
    if (controlled) {
      const len = segmentProgress(progress, start, end);
      return {
        pathLength: 1,
        strokeDasharray: 1,
        strokeDashoffset: 1 - len,
        style: { opacity: len > 0 ? 1 : 0 },
      };
    }
    if (animateDraw) {
      return {
        initial: { pathLength: 0, opacity: 0 },
        whileInView: { pathLength: 1, opacity: 1 },
        viewport: { once: true, amount: 0.2 },
        transition: { duration, delay, ease: EASE_PEN },
      };
    }
    return {};
  };

  const dotScale = controlled ? segmentProgress(progress, 0.93, 1.0) : undefined;

  return (
    <svg
      className={className}
      viewBox="46 26 592 184"
      fill="none"
      role="img"
      aria-label="Om Tilwar signature"
    >
      <g
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.path
          strokeWidth={strokeWidth + 0.5}
          d="M 118 68 C 70 72, 48 134, 80 156 C 110 176, 160 132, 152 84 C 146 56, 108 58, 98 84 C 90 106, 124 128, 152 108 C 162 128, 174 148, 180 112 C 188 102, 200 116, 200 138 C 210 104, 228 102, 232 138 C 238 148, 258 132, 272 118"
          {...pathProps(0.02, 0.34, 0.05, 0.72)}
        />
        <motion.path
          strokeWidth={strokeWidth + 0.5}
          d="M 262 66 C 326 48, 412 36, 488 38"
          {...pathProps(0.34, 0.48, 0.68, 0.36)}
        />
        <motion.path
          strokeWidth={strokeWidth}
          d="M 358 46 C 332 98, 294 162, 268 198 M 326 144 C 350 118, 370 112, 372 136 C 374 150, 398 132, 422 72 C 428 56, 408 118, 404 140 C 416 146, 434 114, 444 136 C 454 112, 470 116, 474 138 C 484 110, 502 112, 500 134 C 514 108, 534 114, 534 136 C 548 114, 570 108, 588 112 C 596 114, 594 126, 616 116"
          {...pathProps(0.48, 0.80, 0.92, 0.85)}
        />
        <motion.path
          strokeWidth={strokeWidth - 1}
          d="M 58 196 L 626 130"
          {...pathProps(0.80, 0.94, 1.58, 0.42)}
        />
      </g>
      {controlled ? (
        <circle
          cx="384"
          cy="84"
          r="6.8"
          fill="var(--mark-strong)"
          style={{
            transformOrigin: '384px 84px',
            transform: `scale(${dotScale ?? 0})`,
            opacity: (dotScale ?? 0) > 0 ? 1 : 0,
          }}
        />
      ) : (
        <motion.circle
          cx="384"
          cy="84"
          r="6.8"
          fill="var(--mark-strong)"
          initial={animateDraw ? { scale: 0, opacity: 0 } : undefined}
          whileInView={animateDraw ? { scale: 1, opacity: 1 } : undefined}
          viewport={{ once: true, amount: 0.2 }}
          transition={animateDraw ? { duration: 0.2, delay: 1.85 } : undefined}
        />
      )}
    </svg>
  );
}
