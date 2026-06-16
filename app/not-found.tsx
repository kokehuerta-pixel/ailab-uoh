'use client';

import Link from 'next/link';
import { BrainCircuit, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-4 py-24 flex flex-col items-center justify-center text-center min-h-[80vh]">
      <div className="bg-gradient-to-br from-accent-violet to-accent-cyan p-4 rounded-2xl shadow-lg mb-8 animate-pulse">
        <BrainCircuit className="w-12 h-12 text-white" />
      </div>
      
      <h1 className="text-6xl font-heading font-medium text-white mb-4">
        404
      </h1>
      
      <h2 className="text-2xl font-heading font-medium text-white mb-6">
        Página no encontrada
      </h2>
      
      <p className="text-text-sec mb-10 leading-relaxed">
        Lo sentimos, la página que buscas no existe o ha sido movida. Puedes volver al directorio principal de herramientas de IA.
      </p>
      
      <Link 
        href="/"
        className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-primary bg-white rounded-full hover:bg-accent-cyan hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(0,195,214,0.2)] hover:-translate-y-0.5"
      >
        <Home className="w-4 h-4" />
        Volver al Inicio
      </Link>
    </div>
  );
}
