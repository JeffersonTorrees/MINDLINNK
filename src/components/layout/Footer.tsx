'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle/40 bg-[#090A12]/90 py-10 text-text-secondary">
      <div className="container grid gap-8 md:grid-cols-2">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-brand-blue">Digital Sanctuary V1.0</p>
          <h2 className="text-2xl font-semibold text-text-primary">Transforme atenção em evolução.</h2>
          <p className="max-w-lg leading-7">MindLink une controle, gamificação e inteligência para que jovens recuperem foco e construam hábitos digitais mais conscientes.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.26em] text-text-muted">Links</p>
            <Link href="#problema" className="block hover:text-white">O Problema</Link>
            <Link href="#como-funciona" className="block hover:text-white">Como Funciona</Link>
            <Link href="#solucao" className="block hover:text-white">Funcionalidades</Link>
          </div>
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.26em] text-text-muted">Contato</p>
            <a href="mailto:hello@mindlink.app" className="block hover:text-white">hello@mindlink.app</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="block hover:text-white">GitHub</a>
            <p className="text-xs text-text-muted">© 2025 MindLink — Todos os direitos reservados</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
