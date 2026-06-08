'use client';

import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

export default function ScrollProvider() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.documentElement.dataset.motion = 'reduced';
      return;
    }

    const lenis = new Lenis({
      // faster, snappier scroll: lower duration
      duration: 0.8,
      // ease-out cubic for responsive feeling
      easing: (t) => 1 - Math.pow(1 - t, 3),
      orientation: 'vertical'
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
