'use client';

import { motion } from 'framer-motion';
import { Globe, MessageSquare, ArrowUpRight } from 'lucide-react';

interface QuickActionsProps {
  trackClick: (eventName: string, params?: Record<string, any>) => void;
}

// Custom SVG components for brand icons that are missing or incompatible in the local lucide-react package
const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

export default function QuickActions({ trackClick }: QuickActionsProps) {
  const actions = [
    {
      id: 'website',
      name: 'Main Website',
      url: 'https://www.manasavetpharma.com/',
      icon: Globe,
      color: 'bg-primary/10 text-primary border-primary/20',
      eventName: 'Visit Website',
      description: 'Explore our full platform, diagnostics profiles, and detailed services.'
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Channel',
      url: 'https://whatsapp.com/channel/0029VbDVH3oLSmbYfYgV7L47',
      icon: MessageSquare,
      color: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      eventName: 'WhatsApp Channel',
      description: 'Subscribe to our broadcast channel for latest updates and animal care tips.'
    },
    {
      id: 'instagram',
      name: 'Instagram Page',
      url: 'https://www.instagram.com/buddynkitty_petsmart',
      icon: InstagramIcon,
      color: 'bg-pink-500/10 text-pink-600 border-pink-500/20',
      eventName: 'Instagram',
      description: 'Follow our pets mart and hospital feed for pet highlights and features.'
    },
    {
      id: 'facebook',
      name: 'Facebook Community',
      url: 'https://www.facebook.com/share/1GSHg8txSm/?mibextid=wwXIfr',
      icon: FacebookIcon,
      color: 'bg-blue-600/10 text-blue-600 border-blue-600/20',
      eventName: 'Facebook',
      description: 'Join our local facebook community and connect with other pet parents.'
    }
  ];

  const handleActionClick = (actionName: string, eventName: string, url: string) => {
    trackClick(eventName, { action: actionName, destination: url });
  };

  return (
    <section className="space-y-6">
      <div className="text-center md:text-left space-y-2">
        <h2 className="font-serif text-2xl font-bold text-text-dark">Quick Connections</h2>
        <p className="text-xs sm:text-sm text-text-light leading-relaxed">
          Quickly access our active broadcasting channels, official social networks, and diagnostic resources.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {actions.map((act, idx) => {
          const ActIcon = act.icon;
          return (
            <motion.a
              key={act.id}
              href={act.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleActionClick(act.name, act.eventName, act.url)}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white p-5 rounded-2xl border border-surface/40 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 ${act.color}`}>
                  <ActIcon className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-base font-bold text-text-dark group-hover:text-primary transition-colors flex items-center gap-1.5">
                    {act.name}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-xs text-text-light leading-relaxed">
                    {act.description}
                  </p>
                </div>
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
