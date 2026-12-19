import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { href: '#experience', label: 'Experience' },
  { href: '#pipeline', label: 'Pipeline' },
  { href: '#work', label: 'Work' },
  { href: '#benchmarks', label: 'Benchmarks' },
  { href: '#recognition', label: 'Recognition' },
  { href: '#skills', label: 'Skills' },
];

export function Header({ theme, onToggleTheme, onOpenCommand }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.querySelector(item.href)).filter(
      Boolean
    ) as Element[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-22% 0px -60% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setMenuOpen(false)}>
          <svg
            className="brand-mark"
            width="20"
            height="20"
            viewBox="0 0 256 256"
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
          <span>{PROFILE.displayName}</span>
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
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Scroll-linked reading progress hairline */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progressScale }}
        aria-hidden="true"
      />

      <div className={`mobile-nav ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a href="#contact" className="nav-link" onClick={() => setMenuOpen(false)}>
          Contact
        </a>
      </div>
    </header>
  );
}
