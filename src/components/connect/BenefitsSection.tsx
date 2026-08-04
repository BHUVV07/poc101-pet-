'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Truck, CheckCircle2, Award } from 'lucide-react';

export default function BenefitsSection() {
  const benefits = [
    {
      title: 'Clinical Accuracy',
      icon: Award,
      desc: 'We enforce absolute clinical diagnostics standards and medical safety checks supervised by board-licensed veterinary professionals.'
    },
    {
      title: 'Cold-Chain Integrity',
      icon: ShieldCheck,
      desc: 'Our pharmaceutical depots utilize state-of-the-art cold-chain temperature chambers (2°C to 8°C) to protect vaccine stability.'
    },
    {
      title: 'Direct Manufacturer Sourcing',
      icon: CheckCircle2,
      desc: 'We source medications and critical supplies directly from global animal health leaders to eliminate gray market risks.'
    },
    {
      title: 'Statewide Logistics',
      icon: Truck,
      desc: 'Our logistics fleet maintains prompt delivery routes across Shivamogga, Bhadravathi, and the greater Malnad region.'
    }
  ];

  return (
    <section className="space-y-10 py-6">
      <div className="text-center md:text-left space-y-2">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-dark">Why Choose Manasa</h2>
        <p className="text-xs sm:text-sm text-text-light leading-relaxed max-w-2xl">
          Earning regional trust for animal health distribution and diagnostics since 1997 through rigorous quality controls.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {benefits.map((ben, idx) => {
          const BenIcon = ben.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/40 p-6 rounded-2xl border border-surface/40 shadow-sm hover:shadow-md transition-shadow duration-300 flex gap-4 items-start"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0">
                <BenIcon className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-base font-bold text-text-dark">
                  {ben.title}
                </h3>
                <p className="text-xs text-text-light leading-relaxed">
                  {ben.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
