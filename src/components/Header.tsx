import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Search } from 'lucide-react';
import { OmSignature } from './OmSignature';

interface HeaderProps {
  onOpenCommand: () => void;
  onOpenMenu: () => void;
}

const NAV_ITEMS = [
  { href: '#top', label: 'Home' },
  { href: '#experience', label: 'Experience' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#work', label: 'Work' },
  { href: '#benchmarks', label: 'Benchmarks' },
  { href: '#recognition', label: 'Recognition' },
  { href: '#skills', label: 'Skills' },
];

export function Header({ onOpenCommand, onOpenMenu }: HeaderProps) {
  const [activeId, setActiveId] = useState<string>('#top');
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    let rafId = 0;
    const updateActive = () => {
      const marker = window.scrollY + 180;
      let current = '#top';
      for (const item of NAV_ITEMS) {
        if (item.href === '#top') continue;
        const el = document.querySelector(item.href) as HTMLElement | null;
        if (el && el.getBoundingClientRect().top + window.scrollY <= marker) {
          current = item.href;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">
          <svg
            className="brand-mark"
            width="28"
            height="28"
            viewBox="36 36 184 184"
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M 128 40 V 82 A 46 46 0 1 0 174 128 H 216 A 88 88 0 1 1 128 40 Z"
            />
            <rect
              fill="var(--mark-strong)"
              x="166"
              y="40"
              width="50"
              height="50"
              rx="7"
            />
          </svg>
          <OmSignature className="brand-signature" strokeWidth={11} />
        </a>

        <nav className="nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? 'active' : ''}`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="nav-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenCommand}
            aria-label="Open command menu (Ctrl+K)"
            title="Command menu (⌘K / Ctrl+K)"
          >
            <Search size={13} />
            <span className="cmd-trigger-text">Jump…</span>
            <kbd>⌘K</kbd>
          </button>

          <button
            type="button"
            className="menu-pill"
            onClick={onOpenMenu}
            aria-label="Open full navigation menu"
            data-cursor="INDEX"
          >
            <Menu size={14} />
            <span>MENU</span>
          </button>
        </div>
      </div>

      {/* Scroll-linked reading progress hairline */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progressScale }}
        aria-hidden="true"
      />
    </header>
  );
}
