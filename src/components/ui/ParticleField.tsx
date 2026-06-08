'use client';

import { useMemo } from 'react';
import Particles from '@tsparticles/react';
import type { Engine } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';

export default function ParticleField() {
  const options = useMemo(() => {
    const isFinePointer = typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer:fine)').matches;

    return {
      fullScreen: { enable: false },
      fpsLimit: 45,
      detectRetina: false,
      interactivity: {
        events: {
          // enable hover only on devices with a fine pointer (mouse)
          onHover: { enable: isFinePointer, mode: 'repulse' },
          resize: { enable: true }
        },
        modes: {
          // reduced repulse to limit expensive calculations
          repulse: { distance: 80, duration: 0.25 }
        }
      },
      particles: {
        color: { value: '#4D5FFF' },
        links: {
          color: '#4D5FFF',
          distance: 120,
          opacity: 0.14,
          width: 1
        },
        move: {
          enable: true,
          speed: 0.28,
          direction: 'none' as const,
          outModes: 'bounce' as const
        },
        number: { value: 24, density: { enable: true, area: 900 } },
        opacity: { value: 0.45 },
        shape: { type: 'circle' as const },
        size: { value: { min: 1, max: 3 } }
      }
    } as const;
  }, []);

  const particlesInit = async (engine: Engine) => {
    await loadSlim(engine);
  };

  return (
    <Particles
      id="mindlink-particles"
      init={particlesInit}
      options={options as any}
      className="absolute inset-0 h-full w-full"
    />
  );
}
