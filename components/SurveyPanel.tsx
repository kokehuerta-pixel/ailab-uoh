'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Sparkles } from 'lucide-react';

export default function SurveyPanel() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate submission flow
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <section id="feedback-survey" className="w-full max-w-2xl mx-auto my-20">
      <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
        <h2 className="text-2xl font-heading font-medium text-white mb-2">Ayúdanos a mejorar</h2>
        <p className="text-text-sec text-sm mb-8">Comparte tu experiencia para optimizar las herramientas del campus.</p>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
             <motion.form 
                key="survey-form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit} 
                className="flex flex-col gap-5"
             >
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-white" htmlFor="profile">Perfil Académico</label>
                  <select 
                    id="profile" 
                    required
                    defaultValue=""
                    className="w-full bg-primary/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-text-main placeholder:text-text-sec focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan outline-none transition-all appearance-none"
                  >
                    <option value="" disabled>Selecciona tu perfil...</option>
                    <option value="student">Estudiante</option>
                    <option value="teacher">Docente</option>
                    <option value="researcher">Investigador</option>
                    <option value="other">Otro</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-white">Calificación General</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(val => (
                      <label key={val} className="cursor-pointer group flex-1">
                        <input 
                          type="radio" 
                          name="rating" 
                          value={val} 
                          required 
                          className="peer sr-only" 
                          aria-label={`Calificar con ${val} estrellas de 5`}
                        />
                        <div className="h-10 rounded-lg flex items-center justify-center border border-white/10 bg-primary/50 text-text-sec peer-checked:bg-accent-violet peer-checked:text-white peer-checked:border-accent-violet transition-colors group-hover:bg-white/5 peer-focus-visible:ring-2 peer-focus-visible:ring-accent-cyan peer-focus-visible:ring-offset-2 peer-focus-visible:outline-none">
                          {val}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-white" htmlFor="comments">Comentarios o Sugerencias</label>
                  <textarea 
                    id="comments" 
                    rows={3} 
                    required
                    placeholder="¿Alguna herramienta que deberíamos añadir?"
                    className="w-full bg-primary/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-text-main placeholder:text-text-sec focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan outline-none transition-all resize-none"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="mt-2 w-full bg-white text-primary hover:bg-accent-cyan hover:text-white font-medium rounded-xl py-3 flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="h-5 w-5 border-2 border-primary border-t-transparent animate-spin rounded-full" />
                  ) : (
                    <>
                      Enviar Opinión <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
             </motion.form>
          ) : (
             <motion.div 
               key="survey-success"
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               className="flex flex-col items-center justify-center py-10 text-center"
             >
               <div className="relative mb-6">
                 <div className="absolute inset-0 bg-accent-cyan/20 blur-xl rounded-full" />
                 <CheckCircle2 className="w-16 h-16 text-accent-cyan relative z-10" />
                 <Sparkles className="w-6 h-6 text-accent-violet absolute -top-2 -right-4 animate-pulse" />
               </div>
               <h3 className="text-2xl font-heading font-medium text-white mb-2">¡Gracias por ayudar!</h3>
               <p className="text-text-sec text-sm">Tus comentarios nos ayudan a mejorar el campus universitario, evaluaremos tu sugerencia pronto.</p>
             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
