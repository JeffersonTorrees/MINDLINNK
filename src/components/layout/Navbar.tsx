'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { navLinks } from '@/lib/constants';
import GlowButton from '@/components/ui/GlowButton';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 72);
    handler();
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header className={`sticky top-0 z-40 border-b ${scrolled ? 'border-border-subtle/80 bg-[#070816]/90 backdrop-blur-2xl' : 'border-transparent bg-transparent'} transition-all duration-300`}>
      <div className="container flex items-center justify-between gap-6 py-4 text-sm">
        <Link href="#hero" className="font-semibold tracking-[0.24em] text-brand-blue">MINDLINK</Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="group relative text-text-secondary transition-colors hover:text-text-primary">
              {link.label}
              <span className="absolute left-0 -bottom-1 h-[1px] w-full origin-left scale-x-0 bg-brand-blue transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <a href="#cta" className="inline-flex items-center justify-center rounded-full border border-transparent bg-brand-blue px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white shadow-glow transition hover:bg-brand-glow">
            Baixar para Android
          </a>
        </div>
      </div>
    </header>
  );
}
