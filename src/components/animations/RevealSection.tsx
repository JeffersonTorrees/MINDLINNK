'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';

export default function RevealSection({ className, children, ...props }: HTMLMotionProps<'section'>) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-120px' }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
}
