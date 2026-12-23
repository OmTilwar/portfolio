import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { LiveClock } from './LiveClock';

interface FullMenuProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

const MENU_LINKS = [
  { num: '00', href: '#top', label: 'Home' },
  { num: '01', href: '#experience', label: 'Experience' },
  { num: '02', href: '#pipeline', label: '10M Pipeline' },
  { num: '03', href: '#work', label: 'Selected Work' },
  { num: '04', href: '#benchmarks', label: 'Benchmark Lab' },
  { num: '05', href: '#recognition', label: 'Recognition' },
  { num: '06', href: '#skills', label: 'Toolkit' },
  { num: '07', href: '#contact', label: 'Contact' },
];

export function FullMenu({ open, onClose, onNavigate }: FullMenuProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="ln-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Full navigation menu"
          data-lenis-prevent
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.52, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="ln-menu-top container">
            <span className="mono ln-menu-kicker">OM TILWAR · INDEX</span>
            <button
              type="button"
              className="ln-menu-close"
              onClick={onClose}
              aria-label="Close menu"
            >
              <span>CLOSE</span>
              <X size={16} />
            </button>
          </div>

          <nav className="ln-menu-body container" aria-label="Full site navigation">
            {MENU_LINKS.map((item, idx) => (
              <motion.button
                key={item.href}
                type="button"
                className="ln-menu-item"
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  delay: 0.12 + idx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => {
                  onClose();
                  onNavigate(item.href);
                }}
              >
                <span className="ln-menu-num mono">{item.num}</span>
                <span className="ln-menu-label">{item.label}</span>
                <ArrowUpRight size={28} className="ln-menu-arrow" />
              </motion.button>
            ))}
          </nav>

          <div className="ln-menu-bottom container">
            <LiveClock />
            <div className="ln-menu-socials mono">
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                GITHUB <ArrowUpRight size={12} />
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                LINKEDIN <ArrowUpRight size={12} />
              </a>
              <a href={PROFILE.ieee} target="_blank" rel="noreferrer">
                IEEE <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          <svg className="ln-menu-ghost" viewBox="0 0 256 256" aria-hidden="true">
            <path
              fill="currentColor"
              d="M 128 40 V 82 A 46 46 0 1 0 174 128 H 216 A 88 88 0 1 1 128 40 Z"
            />
            <rect fill="#d2ff00" x="166" y="40" width="50" height="50" rx="7" opacity="0.55" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
