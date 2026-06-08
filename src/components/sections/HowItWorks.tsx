'use client';

import { motion } from 'framer-motion';
import { timelineSteps } from '@/lib/constants';

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="relative overflow-hidden border-t border-border-subtle/40 bg-bg-secondary py-24">
      <div className="container space-y-10">
        <div className="space-y-3">
          <span className="text-xs uppercase tracking-[0.35em] text-brand-blue">Como Funciona</span>
          <h2 className="text-4xl font-semibold text-white">O fluxo do MindLink em cinco passos claros.</h2>
        </div>
        <div className="relative">
          <div className="absolute left-5 top-0 h-full w-px bg-brand-blue/20" />
          <div className="space-y-8 pl-12">
            {timelineSteps.map((step, index) => (
              <motion.div key={step.id} initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: index * 0.1 }} className="relative rounded-[28px] border border-border-subtle bg-[#0E1023]/80 p-6 shadow-glow">
                <div className="absolute left-[-34px] top-6 flex h-10 w-10 items-center justify-center rounded-full border border-brand-blue bg-[#0A0D1F] text-sm text-brand-blue">{step.id}</div>
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{step.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-text-secondary">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
