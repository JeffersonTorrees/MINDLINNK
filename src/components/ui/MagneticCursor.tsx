'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MagneticCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const [hovering, setHovering] = useState(false);
  const springX = useSpring(mouseX, { stiffness: 400, damping: 28 });
  const springY = useSpring(mouseY, { stiffness: 400, damping: 28 });

  const rafRef = useRef<number | null>(null);
  const lastPos = useRef({ x: -100, y: -100 });
  const lastTarget = useRef<EventTarget | null>(null);
  const frame = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Only enable on desktop to avoid mobile perf issues
    if (!window.matchMedia('(min-width: 768px)').matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      lastPos.current = { x: e.clientX, y: e.clientY };
      lastTarget.current = e.target;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const step = () => {
      const { x, y } = lastPos.current;
      mouseX.set(x);
      mouseY.set(y);

      // throttle hover checks to once every 3 frames
      frame.current = (frame.current + 1) % 3;
      if (frame.current === 0) {
        const t = lastTarget.current as Element | null;
        const isHover = !!(t && t.closest && t.closest('a, button, .glass-card, .motion-hover'));
        setHovering(isHover);
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      className={`pointer-events-none fixed left-0 top-0 z-[9999] h-10 w-10 rounded-full border border-brand-blue bg-brand-blue/10 transition-all duration-200 ${hovering ? 'scale-110 bg-brand-blue/20 shadow-[0_0_40px_rgba(43,59,255,0.25)]' : ''}`}
    />
  );
}
