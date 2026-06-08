'use client';

import { motion } from 'framer-motion';
import { featureCards } from '@/lib/constants';
import GlassCard from '@/components/ui/GlassCard';

export default function Solution() {
  return (
    <section id="solucao" className="py-24">
      <div className="container space-y-8">
        <div className="space-y-3">
          <span className="text-xs uppercase tracking-[0.35em] text-brand-blue">A Solução</span>
          <h2 className="text-4xl font-semibold text-white">Funcionalidades que devolvem atenção sem drama.</h2>
          <p className="max-w-2xl text-text-secondary">Quatro pilares do MindLink com identidade visual forte, interação de alta performance e fluxo diretamente ligado ao hábito.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {featureCards.map((card, index) => (
            <GlassCard key={card.title} tilt className="overflow-hidden" style={{ perspective: 1200 }}>
              <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.75, delay: index * 0.12 }}>
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xl">{card.icon}</div>
                  <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs uppercase tracking-[0.28em] text-brand-blue">{card.badge}</span>
                </div>
                <h3 className="text-2xl font-semibold text-white">{card.title}</h3>
                <p className="mt-4 text-text-secondary">{card.description}</p>
                <div className="mt-6 h-28 overflow-hidden rounded-[28px] bg-[#0F1224] p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-text-secondary">
                      <span>Uso diário</span>
                      <span>76%</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-white/5">
                      <div className="h-full w-[76%] rounded-full bg-gradient-to-r from-brand-blue to-cyan-accent" />
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-[10px] uppercase tracking-[0.35em] text-text-muted">
                    <span className="text-start">Monitorar</span>
                    <span className="text-center">Intervir</span>
                    <span className="text-end">Evoluir</span>
                  </div>
                </div>
              </motion.div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
