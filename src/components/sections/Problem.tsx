'use client';

import { motion } from 'framer-motion';

export default function Problem() {
  return (
    <section id="problema" className="relative overflow-hidden border-t border-border-subtle/40 bg-bg-secondary py-24">
      <div className="container space-y-14">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-[0.35em] text-brand-blue">O Problema</span>
          <h2 className="max-w-3xl text-4xl font-semibold text-white">O design das apps roubou seu tempo. Agora é hora de recuperar o controle.</h2>
          <p className="max-w-2xl text-text-secondary">Os jovens brasileiros passam mais de 7 horas por dia no celular. Não é falta de força de vontade — é atenção sequestrada por produtos criados para prender.</p>
        </div>
        <div className="grid gap-8 xl:grid-cols-3">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="glass-card p-8">
            <p className="text-5xl font-semibold text-brand-blue">7h 23min</p>
            <p className="mt-4 text-text-secondary">É quanto tempo o brasileiro passa, em média, no celular por dia. Fonte: We Are Social 2024.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1 }} className="glass-card p-8">
            <div className="mb-5 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#1A1D34] px-3 py-2 text-sm text-text-secondary">Instagram</span>
              <span className="rounded-full bg-[#1A1D34] px-3 py-2 text-sm text-text-secondary">TikTok</span>
              <span className="rounded-full bg-[#1A1D34] px-3 py-2 text-sm text-text-secondary">YouTube</span>
            </div>
            <p className="text-lg font-semibold text-white">Redes sociais são projetadas por equipes de mil engenheiros para sequestrar sua atenção.</p>
            <p className="mt-4 text-text-secondary">Você está sozinho contra elas? Não. O MindLink devolve a visibilidade do seu uso e a autonomia de escolha.</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="glass-card p-8">
            <div className="h-44 rounded-3xl bg-[#070919] p-6">
              <div className="h-full w-full stroke-current text-brand-blue">
                <svg viewBox="0 0 140 130" fill="none" className="h-full w-full">
                  <path d="M12 110 L30 72 L55 88 L80 50 L108 70 L128 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
            <p className="mt-5 text-lg font-semibold text-white">40% dos jovens relatam ansiedade quando ficam sem o celular.</p>
            <p className="mt-3 text-text-secondary">Isso não é fraqueza. É design intencional. O próximo passo é escolher ferramentas que devolvam estabilidade.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
