'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

type GlassCardProps = HTMLMotionProps<'div'> & {
  tilt?: boolean;
};

export default function GlassCard({ className, tilt, children, ...props }: GlassCardProps) {
  return (
    <motion.div
      whileHover={tilt ? { y: -6, scale: 1.02 } : { y: -4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={cn('glass-card rounded-3xl p-6', className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
