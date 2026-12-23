import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface LoaderScreenProps {
  onComplete?: () => void;
}

const SESSION_KEY = 'om-ln-loader-seen';

export function LoaderScreen({ onComplete }: LoaderScreenProps) {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = 2300;
    const start = performance.now();
    let rafId = 0;
    let closeTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out climb with crisp arrival at 100%
      const eased = 1 - Math.pow(1 - t, 2.4);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = window.setTimeout(() => {
          try {
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // ignore storage errors
          }
          document.body.style.overflow = prevOverflow;
          setVisible(false);
          onComplete?.();
        }, 320);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(closeTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="ln-loader"
          role="status"
          aria-label="Loading portfolio"
          data-lenis-prevent
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Corner telemetry labels */}
          <div className="ln-loader-top">
            <span className="mono">OM TILWAR · PORTFOLIO</span>
            <span className="mono">ML &amp; AI SYSTEMS</span>
          </div>

          {/* Center mark + giant counter */}
          <div className="ln-loader-center">
            <motion.svg
              className="ln-loader-mark"
              width="68"
              height="68"
              viewBox="0 0 256 256"
              aria-hidden="true"
              animate={{ rotate: progress >= 100 ? 90 : (progress / 100) * 90 }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            >
              <path
                fill="#f2f3ee"
                d="M 128 40 V 82 A 46 46 0 1 0 174 128 H 216 A 88 88 0 1 1 128 40 Z"
              />
              <rect fill="#d2ff00" x="166" y="40" width="50" height="50" rx="7" />
            </motion.svg>

            <div className="ln-loader-count">
              {String(progress).padStart(3, '0')}
              <span>%</span>
            </div>

            <div className="ln-loader-track" aria-hidden="true">
              <div
                className="ln-loader-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Bottom telemetry line */}
          <div className="ln-loader-bottom">
            <span className="mono">
              {progress < 35
                ? 'INITIALIZING RECEIPTS'
                : progress < 75
                  ? 'LOADING BENCHMARKS'
                  : progress < 100
                    ? 'CALIBRATING PIPELINE'
                    : 'READY'}
            </span>
            <span className="mono">NAGPUR, IN · 2027</span>
          </div>

          {/* Signature electric lime curtain edge */}
          <div className="ln-loader-edge" aria-hidden="true" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
