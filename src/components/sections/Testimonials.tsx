'use client';

import { motion } from 'framer-motion';
import { testimonialCards } from '@/lib/constants';

export default function Testimonials() {
  return (
    <section className="relative py-24">
      <div className="container space-y-10">
        <div className="space-y-3 text-center">
          <span className="text-xs uppercase tracking-[0.35em] text-brand-blue">Depoimentos</span>
          <h2 className="text-4xl font-semibold text-white">O que os usuários jovens dizem depois de construir o castelo.</h2>
        </div>
        <div className="overflow-hidden rounded-[36px] border border-border-subtle bg-[#0C1020]/90 p-4">
          <motion.div className="flex min-w-full animate-slide gap-6 px-4" initial={{ x: 0 }} animate={{ x: ['0%', '-50%'] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
            {[...testimonialCards, ...testimonialCards].map((testimonial, index) => (
              <div key={`${testimonial.name}-${index}`} className="min-w-[320px] flex-shrink-0 rounded-[28px] border border-border-subtle bg-[#121529]/95 p-8 shadow-glow">
                <div className="mb-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-text-secondary">{testimonial.role}</p>
                  </div>
                  <div className="flex gap-1 text-brand-blue">{Array.from({ length: testimonial.rating }).map((_, i) => (<span key={i}>★</span>))}</div>
                </div>
                <p className="text-text-secondary">{testimonial.quote}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
