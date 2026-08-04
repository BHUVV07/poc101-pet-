'use client';

import { motion } from 'framer-motion';

export default function CommunitySection() {
  return (
    <section className="max-w-3xl mx-auto text-center space-y-6 py-6" id="community-portal">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary px-4 py-1 text-[11px] uppercase tracking-widest font-bold font-mono">
        MANASA CIRCLE
      </span>
      
      <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-dark tracking-tight leading-tight">
        Why Join Our Community?
      </h2>
      
      <div className="space-y-4 text-xs sm:text-sm text-text-light leading-relaxed max-w-2xl mx-auto text-pretty">
        <p>
          By joining the Manasa Vet Ecosystem community, you gain direct access to clinical guidance from over 10+ licensed veterinarians, priority alerts on key vaccine batches, and direct support lines for B2B logistics dispatch.
        </p>
        <p>
          Whether you are a pet parent, a veterinary surgeon, or a commercial livestock farmer, we help unify your animal healthcare needs into a single, seamless digital feed.
        </p>
      </div>
    </section>
  );
}
