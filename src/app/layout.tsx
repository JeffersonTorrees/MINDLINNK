import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScrollProvider from '@/components/layout/ScrollProvider';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  title: 'MindLink — Recupere o controle da sua atenção',
  description: 'O assistente pessoal digital que monitora seu uso de apps, intervém quando você exagera e transforma tempo perdido em desenvolvimento pessoal real.',
  metadataBase: new URL('https://mindlink.example'),
  openGraph: {
    title: 'MindLink — Recupere o controle da sua atenção',
    description: 'O assistente pessoal digital que monitora seu uso de apps, intervém quando você exagera e transforma tempo perdido em desenvolvimento pessoal real.',
    images: ['/og-image.png'],
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="scroll-smooth bg-bg-primary text-text-primary antialiased">
      <body className={`${inter.variable} ${jetbrains.variable} font-sans`}> 
        <div className="min-h-screen bg-bg-primary text-text-primary">
          <ScrollProvider />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
