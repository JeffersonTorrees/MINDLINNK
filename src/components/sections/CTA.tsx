'use client';

import GlowButton from '@/components/ui/GlowButton';

export default function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden border-t border-border-subtle/40 bg-[#05060E] py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(43,59,255,0.18),_transparent_45%)]" />
      <div className="container relative flex flex-col items-center gap-10 text-center">
        <div className="max-w-3xl space-y-6">
          <p className="text-xs uppercase tracking-[0.35em] text-brand-blue">Digital Sanctuary V1.0</p>
          <h2 className="text-[clamp(42px,6vw,72px)] font-semibold text-white">Recupere sua atenção. Construa sua fortaleza.</h2>
          <p className="text-lg leading-8 text-text-secondary">Gratuito. Android. Sem truques. MindLink transforma seu tempo de tela em progresso com intervenções intelligentes e um castelo mental que motiva.</p>
        </div>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <GlowButton variant="primary" className="min-w-[220px]">Baixar para Android</GlowButton>
          <a href="#como-funciona" className="rounded-full border border-border-subtle px-6 py-3 text-sm font-semibold text-text-secondary transition hover:border-brand-blue hover:text-white">Ver documentação técnica</a>
        </div>
        <p className="text-sm uppercase tracking-[0.3em] text-text-muted">Digital Sanctuary V1.0 — MindLink</p>
      </div>
    </section>
  );
}
