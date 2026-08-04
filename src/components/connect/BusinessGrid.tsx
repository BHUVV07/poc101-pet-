'use client';

import { divisionsData } from '../../data/divisions';
import BusinessCard from './BusinessCard';

interface BusinessGridProps {
  trackClick: (eventName: string, params?: Record<string, any>) => void;
}

export default function BusinessGrid({ trackClick }: BusinessGridProps) {
  // Filter for the 5 primary business units
  const activeDivisions = divisionsData.filter(div => 
    ['buddy-kitty', 'manasa-vet-pharma', 'manasa-pets-mart', 'manasa-vet-pharma-wholesale', 'pet-step-integrated-supplies'].includes(div.id)
  );

  return (
    <section className="space-y-8" id="business-grid">
      <div className="text-center md:text-left space-y-2">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-dark">Our Ecosystem Divisions</h2>
        <p className="text-xs sm:text-sm text-text-light leading-relaxed max-w-2xl">
          Five specialized divisions operating in synergy to provide seamless clinical veterinary diagnostics, retail companion care, bulk logistics, and wholesale supplies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {activeDivisions.map((division) => (
          <div key={division.id} className="h-full">
            <BusinessCard division={division} trackClick={trackClick} />
          </div>
        ))}
      </div>
    </section>
  );
}
