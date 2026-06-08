'use client';

import { motion } from 'framer-motion';
import { statsData } from '@/lib/constants';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export default function Stats() {
  return (
    <section className="relative overflow-hidden border-t border-border-subtle/40 bg-[#080811] py-24">
      <div className="container space-y-12">
        <div className="space-y-3 text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-brand-blue">Números que convencem</span>
          <h2 className="text-4xl font-semibold text-white">Dados reais para dar peso ao seu foco.</h2>
          <p className="mx-auto max-w-2xl text-text-secondary">Métricas diretas que mostram onde a mudança começa: menos tempo perdido, menos ansiedade e mais sensação de controle.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {statsData.map((stat, index) => (
            <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.75, delay: index * 0.1 }} key={stat.label} className="rounded-[30px] border border-border-subtle bg-[#101425]/90 p-8 text-center">
              <div className="mb-4 text-4xl font-semibold text-white">
                <AnimatedCounter from={0} to={stat.count} suffix={stat.suffix} />
              </div>
              <p className="text-sm text-text-secondary">{stat.label}</p>
              <div className="mt-6 h-1 rounded-full bg-brand-blue/10">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-brand-blue to-cyan-accent" />
              </div>
              <p className="mt-3 text-xs uppercase tracking-[0.25em] text-text-muted">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
