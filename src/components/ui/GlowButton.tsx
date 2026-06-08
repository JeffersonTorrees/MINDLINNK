'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

type GlowButtonProps = Omit<HTMLMotionProps<'button'>, 'children'> & {
  variant?: 'primary' | 'ghost';
  magnetic?: boolean;
  children?: React.ReactNode;
};

export default function GlowButton({
  className,
  variant = 'primary',
  magnetic,
  children,
  ...props
}: GlowButtonProps) {
  return (
    <motion.button
      whileHover={magnetic ? { scale: 1.02 } : { scale: 1.01 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        'relative inline-flex items-center justify-center rounded-full border px-6 py-3 text-sm font-semibold transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-brand-blue/50',
        variant === 'primary' && 'bg-brand-blue text-white border-transparent shadow-glow hover:bg-brand-glow',
        variant === 'ghost' && 'bg-transparent text-text-primary border border-border-subtle hover:border-brand-glow',
        className
      )}
      {...props}
    >
      {children}
      <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition duration-300 hover:opacity-100 bg-gradient-to-r from-brand-blue via-cyan-accent to-brand-glow blur-xl" />
    </motion.button>
  );
}
