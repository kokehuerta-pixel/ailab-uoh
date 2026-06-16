import type {Metadata} from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'UOH AI Lab | Guía Universitaria de IA',
  description: 'Guía de Inteligencia Artificial para la Comunidad Universitaria. Iniciativa de la Escuela de Ingeniería Comercial y la Universidad de O\'Higgins.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="es" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="antialiased min-h-screen selection:bg-accent-violet selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
