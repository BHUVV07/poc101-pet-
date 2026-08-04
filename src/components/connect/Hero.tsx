'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onJoinClick: () => void;
  trackClick: (eventName: string, params?: Record<string, any>) => void;
}

export default function Hero({ onExploreClick, onJoinClick, trackClick }: HeroProps) {
  const handleExplore = () => {
    trackClick('Hero CTA', { type: 'explore' });
    onExploreClick();
  };

  const handleJoin = () => {
    trackClick('Hero CTA', { type: 'join' });
    onJoinClick();
  };

  return (
    <section className="relative w-full overflow-hidden bg-zinc-950 text-white min-h-[50vh] flex items-center py-12 md:py-16">
      {/* Background image & gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/gallery/pet-step/hero.webp" 
          alt="Manasa Connect Backdrop" 
          className="w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-zinc-950/30" />
        <div className="absolute inset-0 bg-[radial-gradient(#C9A27E_0.8px,transparent_0.8px)] [background-size:28px_28px] opacity-10 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center space-y-6">
        <motion.span 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary px-4 py-1.5 text-[10px] sm:text-xs uppercase tracking-widest font-bold font-mono"
        >
          Unified Digital Gateway
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight max-w-4xl mx-auto tracking-tight"
        >
          Manasa Connect
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm sm:text-base lg:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed text-pretty font-sans"
        >
          Welcome to the digital gateway of the Manasa Vet Ecosystem. Access clinical diagnostic files, connect to B2B veterinary pharma supply streams, schedule companion appointments, or explore our localized care hubs directly from one single touchpoint.
        </motion.p>

        {/* Call to Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4 max-w-md mx-auto sm:max-w-none"
        >
          <button
            onClick={handleExplore}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary/95 text-white px-8 py-3.5 text-xs uppercase tracking-wider font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
          >
            Explore the Ecosystem
            <ArrowRight className="h-4 w-4" />
          </button>
          
          <button
            onClick={handleJoin}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-zinc-800/80 hover:bg-zinc-800 border border-zinc-700 text-white px-8 py-3.5 text-xs uppercase tracking-wider font-semibold transition-all duration-300 hover:-translate-y-0.5"
          >
            <Users className="h-4 w-4 text-primary" />
            Join Our Community
          </button>
        </motion.div>
      </div>
    </section>
  );
}
