'use client';

import { motion } from 'framer-motion';

export default function StatsSection() {
  const stats = [
    { value: '1997', label: 'Ecosystem Founded', detail: 'Serving Shivamogga, KA' },
    { value: '5', label: 'Business Divisions', detail: 'Operating in full synergy' },
    { value: '100%', label: 'Cold-Chain Integrity', detail: 'Safe vaccine shipping compliance' }
  ];

  return (
    <section className="bg-white/40 rounded-3xl border border-surface/40 p-8 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 divide-y divide-surface sm:divide-y-0 sm:divide-x divide-solid">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`flex flex-col items-center justify-center text-center space-y-1.5 ${
              idx > 0 ? 'pt-6 sm:pt-0' : 'pt-0'
            }`}
          >
            <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
              {stat.value}
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono uppercase font-bold text-text-dark tracking-wider">
              {stat.label}
            </span>
            <span className="text-[10px] text-text-light font-medium">
              {stat.detail}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
