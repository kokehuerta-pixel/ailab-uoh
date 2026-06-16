import { AITool } from '@/lib/data';
import { Star, ShieldCheck, ShieldAlert, Shield, ExternalLink, Award, CircleDollarSign } from 'lucide-react';
import { useEffect, useState } from 'react';

interface ToolCardProps {
  tool: AITool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const [votes, setVotes] = useState(tool.votes);
  const [rating, setRating] = useState(tool.rating);
  const [hasVoted, setHasVoted] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<'privacy' | 'price' | null>(null);

  useEffect(() => {
    // Check if user has already voted for this specific tool
    const votedState = localStorage.getItem(`voted_${tool.id}`);
    if (votedState) {
      const data = JSON.parse(votedState);
      setTimeout(() => {
        setHasVoted(true);
        setVotes(data.votes);
        setRating(data.rating);
      }, 0);
    }
  }, [tool.id]);

  const handleVote = () => {
    if (hasVoted) return;
    const newVotes = votes + 1;
    // Visually bump the rating up slightly, capping at 5.0
    const newRating = Math.min(5.0, Number((rating + (5 - rating) / newVotes).toFixed(1)));
    
    setVotes(newVotes);
    setRating(newRating);
    setHasVoted(true);

    localStorage.setItem(`voted_${tool.id}`, JSON.stringify({ votes: newVotes, rating: newRating }));
  };

  const getPrivacyStyles = () => {
    switch(tool.privacy) {
      case 'secure': return 'bg-safe/10 text-safe-text border-safe/20';
      case 'caution': return 'bg-caution/10 text-caution-text border-caution/20';
      case 'risk': return 'bg-risk/10 text-risk-text border-risk/20';
      default: return 'bg-text-sec/10 text-text-sec border-white/10';
    }
  };

  const getPrivacyIcon = () => {
    switch(tool.privacy) {
      case 'secure': return <ShieldCheck className="w-4 h-4 mr-1 shrink-0" />;
      case 'caution': return <ShieldAlert className="w-4 h-4 mr-1 shrink-0" />;
      case 'risk': return <Shield className="w-4 h-4 mr-1 shrink-0" />;
    }
  };

  const getPrivacyLabel = () => {
    switch(tool.privacy) {
      case 'secure': return 'Segura';
      case 'caution': return 'Precaución';
      case 'risk': return 'Riesgo Alto';
    }
  };

  const getPriceLabel = () => {
    switch(tool.price_type) {
      case 'free': return 'Gratis';
      case 'paid': return 'De Pago';
      case 'both': return 'Freemium';
    }
  };

  return (
    <div className={`glass-card rounded-2xl p-6 relative flex flex-col items-start ${tool.campus_pick ? 'border-accent-cobre shadow-[0_0_25px_rgba(255,123,37,0.15)]' : ''}`}>
      {tool.campus_pick && (
        <div className="absolute -top-3 -right-3 bg-accent-cobre text-primary font-bold text-xs px-3 py-1.5 rounded-full flex items-center shadow-lg transform rotate-3">
          <Award className="w-4 h-4 mr-1" />
          Campus Pick
        </div>
      )}
      
      <div className="flex justify-between items-start w-full mb-3">
        <h3 className="text-xl font-heading font-medium text-white">{tool.name}</h3>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/5 text-text-sec border border-white/10">
          {tool.category}
        </span>
      </div>

      <p className="text-accent-violet-text font-semibold text-sm mb-2">{tool.tagline}</p>
      <p className="text-text-sec text-sm flex-grow mb-4 leading-relaxed">{tool.description}</p>
      
      <div className="bg-primary/50 border border-white/5 rounded-lg p-3 w-full mb-4">
        <p className="text-xs text-text-main italic break-words flex flex-col">
          <span className="font-bold text-white mb-1 uppercase text-[10px] tracking-wider">Fortaleza Académica</span>
          {tool.strength}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 w-full mb-5 relative">
        {/* Insignia Privacidad */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setActiveTooltip(activeTooltip === 'privacy' ? null : 'privacy')}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setActiveTooltip(null);
            }}
            className={`w-full flex items-center text-xs px-2 py-1.5 rounded-md border ${getPrivacyStyles()} cursor-pointer hover:bg-white/5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan`}
            aria-expanded={activeTooltip === 'privacy'}
            aria-haspopup="true"
          >
            {getPrivacyIcon()}
            <span className="truncate">{getPrivacyLabel()}</span>
          </button>
          
          {activeTooltip === 'privacy' && (
            <>
              {/* Scrim invisible para cerrar al hacer click fuera */}
              <div className="fixed inset-0 z-30" onClick={() => setActiveTooltip(null)} />
              <div className="absolute bottom-full left-0 mb-2 w-64 bg-card border border-white/10 p-3 rounded-lg shadow-xl text-xs text-text-sec z-40 animate-in fade-in slide-in-from-bottom-1">
                <p className="font-bold text-white mb-1">Privacidad: {getPrivacyLabel()}</p>
                <p className="leading-relaxed whitespace-normal">{tool.privacy_detail}</p>
              </div>
            </>
          )}
        </div>

        {/* Insignia Costo */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setActiveTooltip(activeTooltip === 'price' ? null : 'price')}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setActiveTooltip(null);
            }}
            className="w-full flex items-center text-xs px-2 py-1.5 rounded-md border border-white/10 bg-white/5 text-text-sec cursor-pointer hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
            aria-expanded={activeTooltip === 'price'}
            aria-haspopup="true"
          >
            <CircleDollarSign className="w-4 h-4 mr-1 shrink-0" />
            <span className="truncate">{getPriceLabel()}</span>
          </button>

          {activeTooltip === 'price' && (
            <>
              {/* Scrim invisible para cerrar al hacer click fuera */}
              <div className="fixed inset-0 z-30" onClick={() => setActiveTooltip(null)} />
              <div className="absolute bottom-full right-0 mb-2 w-64 bg-card border border-white/10 p-3 rounded-lg shadow-xl text-xs text-text-sec z-40 animate-in fade-in slide-in-from-bottom-1">
                <p className="font-bold text-white mb-1">Precio: {getPriceLabel()}</p>
                <p className="leading-relaxed whitespace-normal">{tool.price_detail}</p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center w-full mt-auto pt-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <button 
            onClick={handleVote}
            disabled={hasVoted}
            aria-label="Votar por esta herramienta"
            className={`flex items-center gap-1.5 transition-colors focus-visible:outline-none focus:ring-2 focus:ring-accent-cyan rounded-md ${hasVoted ? 'text-accent-cyan' : 'text-text-sec hover:text-white'}`}
          >
            <Star className={`w-5 h-5 ${hasVoted ? 'fill-accent-cyan' : ''}`} />
            <div className="flex flex-col items-start leading-none">
              <span className="text-sm font-bold text-white">{rating.toFixed(1)}</span>
              <span className="text-[10px] opacity-70">{votes} votos</span>
            </div>
          </button>
        </div>

        <a 
          href={tool.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visitar ${tool.name} en una nueva ventana`}
          className="bg-white/10 hover:bg-accent-violet hover:text-white text-text-sec w-11 h-11 rounded-full flex items-center justify-center transition-colors focus-visible:outline-none focus:ring-2 focus:ring-accent-cyan"
        >
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
