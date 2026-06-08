 'use client';

import dynamic from 'next/dynamic';
import GlowButton from '@/components/ui/GlowButton';
import PhoneMockup from '@/components/ui/PhoneMockup';
import ScrollIndicator from '@/components/ui/ScrollIndicator';
import TextReveal from '@/components/animations/TextReveal';

const ParticleField = dynamic(() => import('@/components/ui/ParticleField'), { ssr: false });

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-hero opacity-80" />
      <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top,_rgba(43,59,255,0.22),_transparent_40%)] pointer-events-none" />
      <div className="container relative grid gap-14 xl:grid-cols-[1.2fr_0.8fr] xl:items-center">
        <div className="relative z-10 space-y-8">
          <span className="inline-flex items-center gap-3 rounded-full border border-border-subtle bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-brand-blue">Digital Sanctuary V1.0</span>
          <div className="space-y-4">
            <h1 className="max-w-3xl text-[clamp(48px,8vw,80px)] leading-[0.95] tracking-[-0.03em] text-white">
              <TextReveal text="Você não perdeu o foco." />
              <span className="block text-brand-blue">Seu foco foi <span className="relative inline-flex overflow-hidden">sequestrado.<span className="absolute inset-0 text-brand-blue opacity-70 animate-glitch">sequestrado.</span></span></span>
            </h1>
          </div>
          <p className="max-w-xl text-lg leading-8 text-text-secondary">
            O MindLink monitora, intervém e transforma seu tempo de tela em desenvolvimento real com alertas graduais, bloqueios inteligentes e um castelo mental que cresce com seu foco.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <GlowButton variant="primary" className="min-w-[200px]">Baixar para Android</GlowButton>
            <a href="#como-funciona" className="inline-flex items-center justify-center rounded-full border border-border-subtle px-6 py-3 text-sm font-semibold text-text-secondary transition hover:text-white hover:border-brand-blue">
              Ver como funciona ↓
            </a>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-text-secondary">
            <span className="rounded-full border border-border-subtle bg-white/5 px-4 py-2">Gratuito · Android · Sem anúncios</span>
            <span className="rounded-full border border-border-subtle bg-white/5 px-4 py-2">Baseado em neurociência comportamental</span>
          </div>
          <ScrollIndicator />
        </div>
        <div className="relative z-10 flex justify-center">
          <div className="relative isolate max-w-xl rounded-[48px] border border-border-subtle bg-[#0C0E19]/80 p-6 shadow-glow">
            <div className="absolute -left-10 top-10 h-28 w-28 rounded-full bg-brand-blue/10 blur-3xl" />
            <div className="absolute -right-12 bottom-8 h-32 w-32 rounded-full bg-cyan-accent/10 blur-3xl" />
            <PhoneMockup label="MindLink" />
          </div>
          <div className="pointer-events-none absolute inset-0">
            <ParticleField />
          </div>
        </div>
      </div>
    </section>
  );
}
