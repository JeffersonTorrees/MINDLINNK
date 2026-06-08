'use client';

import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';

type AnimatedCounterProps = {
  from?: number;
  to: number;
  duration?: number;
  suffix?: string;
};

export default function AnimatedCounter({ from = 0, to, duration = 1.4, suffix = '' }: AnimatedCounterProps) {
  const value = useMotionValue(from);
  const spring = useSpring(value, { stiffness: 160, damping: 28 });
  const ref = useRef<HTMLSpanElement | null>(null);
  const formatted = useTransform(spring, (latest) => `${Math.round(latest)}${suffix}`);

  useEffect(() => {
    value.set(to);
  }, [to, value]);

  useEffect(() => {
    const unsubscribe = formatted.on('change', (latest) => {
      if (ref.current) ref.current.textContent = latest;
    });
    return unsubscribe;
  }, [formatted]);

  return <span ref={ref}>{`${from}${suffix}`}</span>;
}
