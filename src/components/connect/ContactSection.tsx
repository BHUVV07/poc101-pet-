'use client';

import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

interface ContactSectionProps {
  trackClick: (eventName: string, params?: Record<string, any>) => void;
}

export default function ContactSection({ trackClick }: ContactSectionProps) {
  const hubs = [
    {
      name: 'Buddy & Kitty Specialty Hospital',
      location: '100 Ft Road, near Kariyanna Building, Vinoba Nagar, Shivamogga – 577204',
      phone: '+91 98869 54762',
      email: 'sales@manasavetpharma.com',
      mapUrl: 'https://maps.app.goo.gl/k98tN6Pmxzndf7d1A'
    },
    {
      name: 'Manasa Vet Pharma',
      location: 'Garden Area Main Road, near Gopi Circle, Shivamogga – 577201',
      phone: '+91 89514 45659',
      email: 'sales@manasavetpharma.com',
      mapUrl: 'https://maps.app.goo.gl/25B4p4eMndX7e6cBA'
    },
    {
      name: 'Manasa Pets Mart',
      location: 'Garden Area Main Road, near Gopi Circle, Shivamogga – 577201',
      phone: '+91 89514 45659',
      email: 'sales@manasavetpharma.com',
      mapUrl: 'https://maps.app.goo.gl/25B4p4eMndX7e6cBA'
    },
    {
      name: 'Manasa Vet Pharma Wholesale Depot',
      location: '1st Floor, Abhijnana, Dr. C L Ramanna Road, KR Puram, Shivamogga – 577202',
      phone: '+91 98869 54762',
      email: 'sales@manasavetpharma.com',
      mapUrl: 'https://maps.app.goo.gl/iZGSxt4Bbf5e87rDA'
    },
    {
      name: 'Pet Step Integrated Supplies',
      location: 'Garden Area Main Road, near Gopi Circle, Shivamogga – 577201',
      phone: '+91 89514 45659',
      email: 'petstepsmg.24@gmail.com',
      mapUrl: 'https://maps.google.com/?q=Pet+Step+Integrated+Supplies+Shivamogga'
    },
    {
      name: 'Manasa Vet Pharma – Sirsi',
      location: 'JRFJ+7HG, Ground Floor, GP Center Court Rd, Yellapur Rd, Sirsi, Karnataka 581401',
      phone: '8105885598',
      email: 'sales@manasavetpharma.com',
      mapUrl: 'https://maps.google.com/?q=JRFJ%2B7HG+Sirsi+Karnataka'
    }
  ];

  const handlePhoneClick = (hubName: string, phoneNumber: string) => {
    trackClick('Phone Click', { hub: hubName, phone: phoneNumber });
  };

  const handleEmailClick = (hubName: string, emailId: string) => {
    trackClick('Email Click', { hub: hubName, email: emailId });
  };

  const handleMapClick = (hubName: string, mapUrl: string) => {
    trackClick('Google Maps Click', { hub: hubName, destination: mapUrl });
  };

  return (
    <section className="space-y-8" id="locations-contact">
      <div className="text-center md:text-left space-y-2">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-dark">Ecosystem Hubs & Locations</h2>
        <p className="text-xs sm:text-sm text-text-light leading-relaxed max-w-2xl">
          Get in touch with our veterinary specialists, pharmacy support desks, or bulk dispatch units.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {hubs.map((hub, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-surface/40 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              <h3 className="font-serif text-base sm:text-lg font-bold text-text-dark leading-tight">
                {hub.name}
              </h3>
              
              <div className="space-y-3">
                {/* Location */}
                <div className="flex gap-2.5 items-start text-xs text-text-light">
                  <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{hub.location}</span>
                </div>

                {/* Phone */}
                <a 
                  href={`tel:${hub.phone}`}
                  onClick={() => handlePhoneClick(hub.name, hub.phone)}
                  className="flex gap-2.5 items-center text-xs text-text-light hover:text-primary transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  <span>{hub.phone}</span>
                </a>

                {/* Email */}
                <a 
                  href={`mailto:${hub.email}`}
                  onClick={() => handleEmailClick(hub.name, hub.email)}
                  className="flex gap-2.5 items-center text-xs text-text-light hover:text-primary transition-colors"
                >
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  <span className="truncate">{hub.email}</span>
                </a>
              </div>
            </div>

            {/* Google Maps Redirect Button */}
            <a 
              href={hub.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleMapClick(hub.name, hub.mapUrl)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-surface hover:bg-surface text-text-dark px-5 py-2.5 text-xs font-semibold transition-all duration-300"
            >
              Get Directions on Map
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
