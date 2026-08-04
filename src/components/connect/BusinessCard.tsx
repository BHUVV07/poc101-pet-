'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface BusinessCardProps {
  division: {
    id: string;
    name: string;
    slug: string;
    type: string;
    heroImage: string;
    overview: string;
    aboutText?: string;
    address: string;
    workingHours: string;
    showcaseImage?: string;
  };
  trackClick: (eventName: string, params?: Record<string, any>) => void;
}

export default function BusinessCard({ division, trackClick }: BusinessCardProps) {
  const handleCtaClick = () => {
    trackClick('Business Card Click', { 
      divisionId: division.id, 
      divisionName: division.name,
      destination: `/${division.slug}` 
    });
  };

  const displayImage = division.showcaseImage || division.heroImage;
  const badgeText = division.type === 'logistics' ? 'LOGISTICS' : (division.type === 'hospital' || division.id === 'buddy-kitty' ? 'CLINICAL' : 'RETAIL & WHOLESALE');

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-3xl overflow-hidden border border-surface/40 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 flex flex-col h-full group"
    >
      {/* Card Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-surface/20 shrink-0">
        <img 
          src={displayImage} 
          alt={division.name} 
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border border-surface/40 px-3 py-1 rounded-full text-[9px] font-mono font-bold uppercase text-primary shadow-sm">
          {badgeText}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-1 justify-between space-y-6">
        <div className="space-y-3">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-text-dark leading-tight group-hover:text-primary transition-colors">
            {division.name}
          </h3>
          <p className="text-xs text-text-light leading-relaxed line-clamp-4">
            {division.aboutText || division.overview}
          </p>
        </div>

        {/* Card CTA */}
        <div className="pt-4 border-t border-surface/30">
          <Link 
            href={`/${division.slug}`}
            onClick={handleCtaClick}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary/95 text-white px-5 py-2.5 text-xs font-semibold shadow-sm hover:shadow-md transition-all duration-300"
          >
            Visit Division
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
