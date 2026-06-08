'use client';

import { motion } from 'framer-motion';

export default function Castle() {
  return (
    <section id="castelo" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(77,95,255,0.2),_transparent_40%)]" />
      <div className="container relative grid gap-12 xl:grid-cols-[0.8fr_1.2fr] xl:items-center">
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-[0.35em] text-brand-blue">Gamificação Comportamental</span>
          <h2 className="text-4xl font-semibold text-white">Seu cérebro precisa de recompensas. Damos as certas.</h2>
          <p className="max-w-xl text-text-secondary">O Castelo Mental cresce com cada meta cumprida. Cada dia de foco é uma pedra a mais na sua fortaleza mental.</p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-border-subtle bg-[#0F1224]/90 p-4 text-center">
              <p className="text-2xl font-semibold text-white">950 / 1200</p>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-text-muted">XP</p>
            </div>
            <div className="rounded-3xl border border-border-subtle bg-[#0F1224]/90 p-4 text-center">
              <p className="text-2xl font-semibold text-white">Nível 12</p>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-text-muted">Ranking</p>
            </div>
            <div className="rounded-3xl border border-border-subtle bg-[#0F1224]/90 p-4 text-center">
              <p className="text-2xl font-semibold text-white">7 dias</p>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-text-muted">Streak</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.85 }} className="relative mx-auto flex h-[420px] max-w-[520px] items-center justify-center overflow-hidden rounded-[46px] border border-border-subtle bg-[#0C0E1F]/90 p-8 shadow-glow">
            <div className="absolute inset-0 bg-[radial-gradient(circle,_rgba(0,229,255,0.08),transparent_30%)]" />
            <div className="relative z-10 flex flex-col items-center gap-6 text-center text-white">
              <div className="grid h-36 w-36 place-items-center rounded-full bg-[#121631]/80 ring-1 ring-brand-blue/20">
                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-brand-blue to-cyan-accent/30" />
              </div>
              <p className="max-w-sm text-sm text-text-secondary">Partículas de luz flutuando ao redor do castelo. O progresso é visual e emocional, não apenas numérico.</p>
            </div>
            <div className="absolute bottom-8 left-1/2 h-1 w-3/4 -translate-x-1/2 rounded-full bg-brand-blue/20 blur-sm" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
