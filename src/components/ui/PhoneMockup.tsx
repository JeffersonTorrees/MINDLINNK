'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

type PhoneMockupProps = {
  className?: string;
  label?: string;
};

export default function PhoneMockup({ className, label }: PhoneMockupProps) {
  return (
    <motion.div
      initial={{ y: 24, opacity: 0, rotate: -2 }}
      animate={{ y: 0, opacity: 1, rotate: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'relative mx-auto w-[320px] overflow-hidden rounded-[38px] border border-border-subtle bg-[#090B19]/70 p-4 shadow-glow backdrop-blur-2xl',
        className
      )}
    >
      <div className="absolute inset-x-1 top-3 h-1.5 rounded-full bg-brand-blue/20" />
      <div className="absolute inset-x-12 top-6 h-1.5 rounded-full bg-brand-glow/30" />
      <div className="h-[620px] rounded-[30px] bg-[#050616] p-5 shadow-inner shadow-black/50">
        <div className="flex items-center justify-between rounded-3xl bg-[#121723] px-4 py-3 text-xs text-text-secondary">
          <span>{label ?? 'Dashboard'}</span>
          <span className="rounded-full bg-brand-blue/10 px-2 py-1 text-cyan-accent">Ativo</span>
        </div>
        <div className="mt-6 space-y-4 text-sm">
          <div className="rounded-3xl bg-[#121724] p-4">
            <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-text-muted">
              <span>Tempo de uso</span>
              <span>7h 23m</span>
            </div>
            <div className="h-14 overflow-hidden rounded-3xl bg-[#0B0F21]">
              <div className="h-full w-[72%] bg-gradient-to-r from-brand-blue to-cyan-accent" />
            </div>
          </div>
          <div className="rounded-3xl bg-[#121724] p-4">
            <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-text-muted">
              <span>Apps dominantes</span>
              <span>4 bloqueios</span>
            </div>
            <div className="space-y-3 text-sm text-text-primary">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-3 w-3 rounded-full bg-cyan-accent" />
                Instagram
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-3 w-3 rounded-full bg-purple-accent" />
                YouTube
              </div>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-3 w-3 rounded-full bg-brand-blue" />
                TikTok
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
