import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.4 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = (e.target as HTMLElement | null)?.closest(
        '[data-cursor], button, a'
      ) as HTMLElement | null;

      if (target) {
        setActive(true);
        const custom = target.getAttribute('data-cursor');
        if (custom) setLabel(custom);
        else if (target.classList.contains('showcase-card') || target.classList.contains('archive-card')) {
          setLabel('OPEN');
        } else {
          setLabel(null);
        }
      } else {
        setActive(false);
        setLabel(null);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled) return null;

  return (
    <div className="ln-cursor-layer" aria-hidden="true">
      <motion.div
        className={`ln-cursor-ring ${active ? 'is-active' : ''} ${label ? 'has-label' : ''}`}
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
      >
        {label && <span className="ln-cursor-label">{label}</span>}
      </motion.div>
      <motion.div
        className="ln-cursor-dot"
        style={{ x: mouseX, y: mouseY, opacity: visible && !label ? 1 : 0 }}
      />
    </div>
  );
}
