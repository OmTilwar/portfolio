import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { OmSignature } from './OmSignature';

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

    const duration = 2600;
    const start = performance.now();
    let rafId = 0;
    let closeTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth constant-ish pen speed so the signature reads like real handwriting
      const eased = t < 0.85 ? t * 1.02 : 0.867 + ((t - 0.85) / 0.15) * 0.133;
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        closeTimer = window.setTimeout(() => {
          try {
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // ignore storage errors
          }
          document.body.style.overflow = prevOverflow;
          setVisible(false);
          onComplete?.();
        }, 380);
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

          {/* Center live-signed signature + synchronized progress */}
          <div className="ln-loader-center">
            <motion.svg
              className="ln-loader-mark"
              width="44"
              height="44"
              viewBox="36 36 184 184"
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

            <div className="ln-loader-sig-wrap">
              <OmSignature
                className="ln-loader-signature"
                progress={progress / 100}
                strokeWidth={10}
              />
            </div>

            <div className="ln-loader-progress-meta">
              <div className="ln-loader-track" aria-hidden="true">
                <div
                  className="ln-loader-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="ln-loader-pct mono">
                {String(progress).padStart(3, '0')}
                <span>%</span>
              </span>
            </div>
          </div>

          {/* Bottom telemetry line */}
          <div className="ln-loader-bottom">
            <span className="mono">
              {progress < 34
                ? 'SIGNING · OM'
                : progress < 80
                  ? 'SIGNING · TILWAR'
                  : progress < 100
                    ? 'FINISHING STROKE'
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
