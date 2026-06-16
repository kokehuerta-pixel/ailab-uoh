'use client';

import { useState, useMemo } from 'react';
import { Search, BrainCircuit, Shield } from 'lucide-react';
import { toolsData } from '@/lib/data';
import ToolCard from '@/components/ToolCard';
import SurveyPanel from '@/components/SurveyPanel';

const CATEGORIES = ["Todas", "Investigación Académica", "Escritura y Traducción", "Modelos Generales", "Programación y STEM", "Creatividad y Video", "Productividad"];

export default function AILabPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todas');
  const [costFilter, setCostFilter] = useState('all');
  const [secureOnly, setSecureOnly] = useState(false);

  // Derived filtered tools based on real-time filters
  const filteredTools = useMemo(() => {
    return toolsData.filter((tool) => {
      // 1. Text Search (name, tagline, description, strength, keywords)
      const searchTerm = searchQuery.toLowerCase().trim();
      const matchesSearch = !searchTerm || 
        [tool.name, tool.tagline, tool.description, tool.strength, ...tool.keywords]
        .some(text => text.toLowerCase().includes(searchTerm));

      // 2. Category
      const matchesCategory = activeCategory === 'Todas' || tool.category === activeCategory;

      // 3. Cost
      const matchesCost = costFilter === 'all' 
        ? true 
        : costFilter === 'free' 
          ? (tool.price_type === 'free' || tool.price_type === 'both')
          : (tool.price_type === 'paid' || tool.price_type === 'both');

      // 4. Privacy
      const matchesPrivacy = secureOnly ? tool.privacy === 'secure' : true;

      return matchesSearch && matchesCategory && matchesCost && matchesPrivacy;
    });
  }, [searchQuery, activeCategory, costFilter, secureOnly]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "AI Lab",
            "description": "Guía de Inteligencia Artificial para la Comunidad Universitaria. Iniciativa de Ingeniería Comercial y la UOH.",
            "url": "https://ailab.uoh.cl"
          })
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col min-h-screen">
        
        {/* Navigation / Header */}
        <header id="main-nav" className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="flex items-center gap-3">
            <img src="/uoh_logo_blanco.svg" alt="Universidad de O'Higgins" width={140} height={28} className="h-7 w-auto opacity-90 hover:opacity-100 transition-opacity" />
            <div className="hidden sm:block w-px h-6 bg-white/10 mx-2" />
            <span className="text-2xl font-heading font-medium tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-text-sec select-none">
              AI Lab
            </span>
          </div>

          <div className="relative w-full md:w-96 group">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-text-sec group-focus-within:text-accent-cyan transition-colors" />
            <input 
              type="text" 
              id="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre, función o keywords..."
              aria-label="Buscar herramientas de IA"
              className="w-full bg-white/5 border border-white/10 rounded-full py-3.5 pl-12 pr-4 text-sm text-text-main transition-all duration-300 focus:bg-white/10 focus:border-accent-cyan focus:shadow-[0_0_20px_rgba(0,180,216,0.2)] placeholder:text-text-sec outline-none"
            />
          </div>
        </header>

        {/* Hero Section */}
        <section id="hero" className="flex flex-col items-center text-center mt-6 mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-medium text-white tracking-tight mb-6 max-w-4xl">
            Guía de Inteligencia Artificial para la <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-violet to-accent-cyan">Comunidad Universitaria</span>
          </h1>
          <p className="text-lg text-text-sec mb-10 max-w-2xl leading-relaxed">
            Explora de manera inteligente nuestro directorio curado de herramientas. Maximiza tu aprendizaje asegurando el uso ético y la privacidad de tu información.
          </p>
          
          <a 
            href="/prompts"
            className="inline-flex items-center justify-center px-8 py-3.5 mb-14 text-sm font-medium text-primary bg-white rounded-full hover:bg-accent-cyan hover:text-white transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(0,180,216,0.35)] hover:-translate-y-1"
          >
            Ir al Panel de Prompts →
          </a>

          <div className="flex flex-wrap items-center justify-center gap-2 w-full max-w-5xl">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                aria-label={`Filtrar por ${cat}`}
                className={`px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border focus-visible:outline-none focus:ring-2 focus:ring-accent-cyan ${activeCategory === cat ? 'bg-accent-violet border-accent-violet text-white shadow-[0_0_15px_rgba(0,117,201,0.35)]' : 'bg-transparent border-white/10 text-text-sec hover:bg-white/5 hover:text-white'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Filters Bar */}
        <div id="filter-controls" className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-card/50 border border-white/5 p-4 rounded-2xl backdrop-blur-md">
          <div className="flex items-center gap-2 text-sm text-white bg-primary p-1 rounded-lg border border-white/10">
            {[
              { id: 'all', label: 'Cualquier Costo' }, 
              { id: 'free', label: 'Planes Gratuitos' }, 
              { id: 'paid', label: 'Solo de Pago' }
            ].map(filter => (
              <button
                key={filter.id}
                onClick={() => setCostFilter(filter.id)}
                aria-label={`Filtrar por costo: ${filter.label}`}
                className={`px-4 py-1.5 rounded-md transition-colors ${costFilter === filter.id ? 'bg-white/10 text-white font-medium' : 'text-text-sec hover:text-white'}`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 cursor-pointer group select-none px-2 py-1">
            <div className="relative flex items-center justify-center w-5 h-5">
              <input 
                type="checkbox" 
                checked={secureOnly}
                onChange={(e) => setSecureOnly(e.target.checked)}
                className="peer sr-only"
                aria-label="Mostrar solo herramientas con Garantía de Privacidad"
              />
              <div className="w-5 h-5 bg-primary border-2 border-white/20 rounded transition-all peer-checked:bg-safe peer-checked:border-safe group-hover:border-safe/50 flex items-center justify-center">
                <Shield className={`w-3 h-3 text-primary transition-opacity ${secureOnly ? 'opacity-100' : 'opacity-0'}`} strokeWidth={3} />
              </div>
            </div>
            <span className="text-sm text-text-sec group-hover:text-white transition-colors">
              Mostrar solo seguras <span className="hidden sm:inline">(Privacidad garantizada)</span>
            </span>
          </label>
        </div>

        {/* Directory Grid */}
        <main id="directory-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredTools.length > 0 ? (
            filteredTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center flex flex-col items-center">
              <Search className="w-12 h-12 text-white/10 mb-4" />
              <h3 className="text-xl text-white mb-2 font-heading">No se encontraron herramientas</h3>
              <p className="text-text-sec">Ajusta tus filtros o prueba otras palabras clave en el buscador.</p>
            </div>
          )}
        </main>

        {/* Survey Section */}
        <SurveyPanel />

      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-white/5 bg-primary/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col items-center text-center">
            <p className="text-sm text-text-sec max-w-xl mx-auto mb-6 italic opacity-80">
              &quot;AI Lab promueve el uso transparente e íntegro de la inteligencia artificial. Verifica las políticas institucionales antes de procesar datos privados.&quot;
            </p>
            <div className="flex items-center gap-6 text-sm text-text-sec mb-6">
              <a href="#" className="hover:text-accent-cyan transition-colors">Privacidad</a>
              <a href="#" className="hover:text-accent-cyan transition-colors">Términos de Uso</a>
              <a href="#" className="hover:text-accent-cyan transition-colors">Contacto Universitario</a>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-5xl border-t border-white/5 pt-6 gap-4">
              <p className="text-xs text-white/30">© {new Date().getFullYear()} AI Lab - Directorio Universitario.</p>
              <div className="flex items-center gap-2 opacity-40 hover:opacity-75 transition-opacity">
                <span className="text-xs text-text-sec">Desarrollado por Ingeniería Comercial</span>
                <div className="w-px h-4 bg-white/20 mx-1" />
                <img src="/uoh_logo_blanco.svg" alt="Universidad de O'Higgins" width={80} height={16} className="h-4 w-auto" />
              </div>
            </div>
        </div>
      </footer>
    </>
  );
}
