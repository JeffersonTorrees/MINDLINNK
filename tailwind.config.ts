import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#09090F',
          secondary: '#0D0D1A',
          card: '#12121F',
          cardHover: '#1A1A2E'
        },
        brand: {
          blue: '#2B3BFF',
          glow: '#3D4FFF',
          subtle: '#1A2080',
          neon: '#4D5FFF'
        },
        accent: {
          cyan: '#00E5FF',
          purple: '#7B5EA7',
          purpleLite: '#9B7FCC'
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#A0A0B8',
          muted: '#5A5A7A',
          neon: '#6B7BFF'
        },
        border: {
          subtle: 'rgba(43, 59, 255, 0.15)',
          glow: 'rgba(43, 59, 255, 0.4)'
        }
      },
      boxShadow: {
        glow: '0 0 40px rgba(43, 59, 255, 0.22)',
        glass: '0 24px 80px rgba(0, 0, 0, 0.25)'
      },
      backgroundImage: {
        'gradient-hero': 'radial-gradient(ellipse at 50% 0%, rgba(43,59,255,0.3) 0%, transparent 70%)',
        'gradient-card': 'linear-gradient(135deg, rgba(43,59,255,0.08) 0%, transparent 100%)',
        'gradient-blue': 'linear-gradient(135deg, #2B3BFF 0%, #1A2080 100%)',
        'gradient-glow': 'linear-gradient(135deg, #3D4FFF 0%, #00E5FF 100%)'
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.02)', opacity: '0.92' }
        },
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      },
      animation: {
        glow: 'pulseGlow 3s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite'
      }
    }
  },
  plugins: []
};

export default config;
