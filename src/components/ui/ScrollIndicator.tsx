'use client';

import { motion } from 'framer-motion';

export default function ScrollIndicator() {
  return (
    <motion.a
      href="#como-funciona"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mt-10 inline-flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-text-secondary transition hover:text-white"
    >
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border-subtle text-brand-blue shadow-glow">
        ↓
      </span>
      Ver como funciona
    </motion.a>
  );
}
