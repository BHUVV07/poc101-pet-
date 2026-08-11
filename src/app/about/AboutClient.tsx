'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  Heart, Activity, ShoppingBag, Shield, Package, Hospital, 
  Building2, Truck, Users, Award, GraduationCap, Trophy, 
  ArrowRight, ShieldCheck, CheckCircle2, ChevronRight, HelpCircle
} from 'lucide-react';
import { companyDetails } from '../../data/company';

export default function AboutClient() {
  const prefersReducedMotion = useReducedMotion();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  // Evolution Chronology data
  const evolutionStages = [
    {
      stage: '01',
      title: 'Veterinary Medicines',
      icon: Activity,
      description: 'Sourced premium quality medicines to address regional farm animal and livestock wellness.'
    },
    {
      stage: '02',
      title: 'Retail Business',
      icon: ShoppingBag,
      description: 'Opened retail dispensaries providing companion-care therapeutics directly to pet parents.'
    },
    {
      stage: '03',
      title: 'Wholesale Distribution',
      icon: Building2,
      description: 'Launched B2B apothecary depots near Kote to supply medical inventories to regional clinics.'
    },
    {
      stage: '04',
      title: 'Statewide Distribution',
      icon: Truck,
      description: 'Built high-fidelity cold-chain transport networks servicing clinics across Karnataka.'
    },
    {
      stage: '05',
      title: 'Integrated Ecosystem',
      icon: Package,
      description: 'Synthesized clinics, diagnostics, and wholesale logistics into one unified pet healthcare loop.'
    }
  ];

  // Who We Serve data
  const customerSegments = [
    { name: 'Veterinary Doctors', icon: Activity, description: 'Providing clinical diagnostic kits and specialized prescription drugs.' },
    { name: 'Pet Owners', icon: Heart, description: 'Delivering premium diets, accessories, and outpatient pharmacy retail.' },
    { name: 'Dairy Farmers', icon: Award, description: 'Supplying bulk livestock feeds, therapeutics, and essential cattle vaccines.' },
    { name: 'Poultry Farmers', icon: Trophy, description: 'Delivering biosecurity kits, veterinary nutrients, and feed additives.' },
    { name: 'Livestock Professionals', icon: Users, description: 'Assisting breeders and livestock managers with certified veterinary vaccines.' },
    { name: 'Veterinary Hospitals', icon: Hospital, description: 'Supplying bulk pharmacy inventory and advanced surgical supplies.' },
    { name: 'Government Departments', icon: Building2, description: 'Supporting public health initiatives and local procurement projects.' },
    { name: 'Educational Institutions', icon: GraduationCap, description: 'Partnering with research laboratories and veterinary science academies.' },
    { name: 'KMF & Allied Organisations', icon: Package, description: 'Collaborating with regional milk federations and dairy cooperatives.' }
  ];

  // Achievements & Recognitions
  const achievements = [
    { title: 'Highest Sales Awards', desc: 'Honored by leading multinational pharmaceutical companies for distribution scale.' },
    { title: 'Loyalty Awards', desc: 'Commended for decades of ethical partnership with medical manufacturers.' },
    { title: 'Outstanding Customer Service', desc: 'Trusted by over 500+ veterinary clinics and doctors across Karnataka.' },
    { title: 'Business Recognition', desc: 'Recognized by state trade associations for distribution excellence.' },
    { title: 'Chamber of Commerce Recognition', desc: 'Lauded for contribution to regional commerce and animal husbandry.' },
    { title: 'Best Business Awards', desc: 'Voted as a leading regional distributor in animal health logistics.' }
  ];

  // Values
  const values = [
    { title: 'Quality Assurance', icon: CheckCircle2, desc: 'Maintaining strict therapeutic safety and storage compliance.' },
    { title: 'Integrity First', icon: ShieldCheck, desc: 'Providing authentic diagnostics and certified medical cold-chains.' },
    { title: 'Circle of Trust', icon: Heart, desc: 'Decades of verified relationships with veterinarians and practitioners.' },
    { title: 'Customer Relationships', icon: Users, desc: 'Engaging closely with farm cooperatives, retail stores, and pet parents.' },
    { title: 'Ethical Healthcare', icon: Activity, desc: 'Prioritizing animal health and welfare above corporate transactions.' },
    { title: 'Reliable Distribution', icon: Truck, desc: 'Delivering key vaccines and therapeutics when regional clinics need them most.' }
  ];

  return (
    <div className="bg-brand-bg text-text-dark min-h-screen">
      
      {/* SECTION 1: HERO */}
      <section className="relative w-full overflow-hidden bg-zinc-950 text-white min-h-[55vh] flex items-center">
        {/* Cinematic Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/gallery/pet-step/hero.webp" 
            alt="Manasa Vet Ecosystem Legacy Background" 
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/60 to-zinc-950/20" />
          <div className="absolute inset-0 bg-[radial-gradient(#C9A27E_0.8px,transparent_0.8px)] [background-size:28px_28px] opacity-10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 text-center space-y-6">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary px-4 py-1 text-xs uppercase tracking-widest font-bold font-mono"
          >
            OUR LEGACY
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight max-w-4xl mx-auto text-balance"
          >
            Building Trust in Animal Healthcare Since 1997
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-sm sm:text-base lg:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed text-pretty font-sans"
          >
            For over 27 years, the Manasa Vet Ecosystem has evolved from a dedicated local veterinary pharmacy into Karnataka&apos;s trusted network for animal healthcare distribution, clinical diagnostics, and cold-chain vaccine logistics.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-24">
        
        {/* SECTION 2: LEGACY HIGHLIGHTS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {[
            { value: '1997', label: 'Founded', detail: 'In Shivamogga, KA' },
            { value: '27+', label: 'Years of Excellence', detail: 'Of dedicated service' },
            { value: '5', label: 'Business Units', detail: 'Operating in synergy' },
            { value: 'Statewide', label: 'Distribution Network', detail: 'Across Karnataka' }
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-surface/40 shadow-sm flex flex-col items-center justify-center text-center space-y-2 hover:shadow-md transition-shadow duration-300"
            >
              <span className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
                {stat.value}
              </span>
              <span className="text-[11px] font-mono uppercase font-bold text-text-dark tracking-wider block">
                {stat.label}
              </span>
              <span className="text-[10px] text-text-light font-medium">
                {stat.detail}
              </span>
            </motion.div>
          ))}
        </section>

        {/* SECTION 3: OUR STORY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Legacy image */}
          <div className="lg:col-span-5 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-3xl overflow-hidden border-[6px] border-white shadow-xl bg-surface/20">
            <img 
              src="/gallery/pet-step/about.webp" 
              alt="Veterinarians working in state-of-the-art clinic laboratory" 
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-surface/20 shadow-md">
              <p className="font-serif italic text-xs text-text-dark leading-relaxed text-center">
                &ldquo;A legacy built on clinical accuracy and deep-rooted community trust.&rdquo;
              </p>
            </div>
          </div>

          {/* Right: Story details */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary px-4 py-1 text-[11px] uppercase tracking-widest font-bold font-mono">
              OUR CHRONICLE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text-dark tracking-tight leading-tight">
              A Legacy of Dedicated Care
            </h2>
            <div className="space-y-4 text-sm text-text-light leading-relaxed font-sans">
              <p>
                Dr. C. L. Ramanna&apos;s pioneering vision in 1997 laid the cornerstone of what is now the Manasa Vet Ecosystem. Over the decades, we have remained steadfast in our commitment to animal welfare and professional veterinary diagnostics. What began as a neighborhood apothecary in Shivamogga has expanded to address critical healthcare gaps by integrating veterinary clinics, cold-chain transport logistics, B2B wholesale depots, and retail outlets.
              </p>
              <p>
                By maintaining direct relationships with leading global pharmaceutical manufacturers, we ensure that veterinary surgeons, retail pharmacies, and farming institutions have immediate access to high-integrity vaccines, medicines, and specialized diagnostic kits. This commitment to quality has established Manasa as a primary symbol of credibility in Karnataka.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: BUSINESS EVOLUTION */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary px-4 py-1 text-[11px] uppercase tracking-widest font-bold font-mono">
              THE CHRONOLOGY
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-dark">
              Our Business Evolution
            </h2>
            <p className="text-xs sm:text-sm text-text-light">
              How we expanded from a single neighborhood apothecary into a complete regional pet healthcare loop.
            </p>
          </div>

          {/* Evolution Progression Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative">
            {evolutionStages.map((stage, idx) => {
              const StageIcon = stage.icon;
              return (
                <div key={idx} className="relative flex flex-col items-center text-center p-6 bg-white rounded-2xl border border-surface/40 shadow-sm space-y-4 hover:shadow-md transition-shadow duration-300">
                  {/* Subtle Connecting Arrow on desktop */}
                  {idx < evolutionStages.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -translate-y-1/2 -right-3.5 z-10 text-surface/80">
                      <ChevronRight className="h-6 w-6" />
                    </div>
                  )}
                  
                  {/* Number Badge */}
                  <span className="text-[10px] font-mono font-bold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                    STAGE {stage.stage}
                  </span>

                  <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <StageIcon className="h-6 w-6" />
                  </div>

                  <h3 className="font-serif text-base font-bold text-text-dark leading-tight">
                    {stage.title}
                  </h3>
                  
                  <p className="text-xs text-text-light leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 5: WHO WE SERVE */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent px-4 py-1 text-[11px] uppercase tracking-widest font-bold font-mono">
              OUR CUSTOMERS
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-dark">
              Supporting the Care Community
            </h2>
            <p className="text-xs sm:text-sm text-text-light">
              We distribute vital veterinary pharmaceutical products, diagnostics, and lifestyles across diverse segments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {customerSegments.map((segment, idx) => {
              const SegmentIcon = segment.icon;
              return (
                <div 
                  key={idx}
                  className="bg-white p-6 rounded-2xl border border-surface/40 shadow-sm flex gap-4 items-start hover:scale-[1.02] hover:shadow-md transition-all duration-300"
                >
                  <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                    <SegmentIcon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-base font-bold text-text-dark">
                      {segment.name}
                    </h4>
                    <p className="text-xs text-text-light leading-relaxed">
                      {segment.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 6: OUR VALUES */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary px-4 py-1 text-[11px] uppercase tracking-widest font-bold font-mono">
              OUR FOUNDATION
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-dark">
              Ecosystem Values
            </h2>
            <p className="text-xs sm:text-sm text-text-light">
              The ethical standards governing our pharmacies, B2B wholesale depots, and veterinary clinics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val, idx) => {
              const ValIcon = val.icon;
              return (
                <div 
                  key={idx}
                  className="p-6 rounded-2xl bg-surface/20 border border-surface/30 space-y-3 hover:bg-surface/30 transition-colors duration-200"
                >
                  <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <ValIcon className="h-5 w-5" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-text-dark">
                    {val.title}
                  </h4>
                  <p className="text-xs text-text-light leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 7: RECOGNITION & ACHIEVEMENTS */}
        <section className="space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary px-4 py-1 text-[11px] uppercase tracking-widest font-bold font-mono">
              OUR MILESTONES
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-dark">
              Recognition & Achievements
            </h2>
            <p className="text-xs sm:text-sm text-text-light">
              Reflecting our commitment to distribution compliance, customer support, and medical partner loyalty.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((ach, idx) => (
              <div 
                key={idx}
                className="bg-white p-6 rounded-2xl border border-surface/40 shadow-sm space-y-3 hover:shadow-md transition-shadow duration-300"
              >
                <div className="h-10 w-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                  <Trophy className="h-5 w-5" />
                </div>
                <h4 className="font-serif text-base font-bold text-text-dark">
                  {ach.title}
                </h4>
                <p className="text-xs text-text-light leading-relaxed">
                  {ach.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 8: VISION FOR TOMORROW */}
        <section className="bg-surface/30 border border-surface/30 p-8 sm:p-12 md:p-16 rounded-3xl text-center max-w-4xl mx-auto space-y-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#C9A27E_0.8px,transparent_0.8px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent px-4 py-1 text-[11px] uppercase tracking-widest font-bold font-mono">
            LOOKING AHEAD
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text-dark tracking-tight leading-tight">
            Our Vision for Tomorrow
          </h2>
          <p className="text-sm sm:text-base text-text-light leading-relaxed max-w-2xl mx-auto text-pretty font-sans">
            &ldquo;Our vision is to serve as Karnataka&apos;s most reliable animal healthcare network, expanding cold-chain diagnostic infrastructure and veterinary resources to guarantee timely treatment access for every farm animal, livestock network, and companion pet.&rdquo;
          </p>
        </section>

        {/* SECTION 9: CALL TO ACTION */}
        <section className="text-center max-w-3xl mx-auto space-y-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-text-dark leading-tight">
            Experience the Manasa Vet Ecosystem
          </h2>
          <p className="text-sm text-text-light leading-relaxed max-w-xl mx-auto">
            Discover our veterinary hospital services, explore bulk wholesale pharmacy supplies, or contact our support team.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link
              href="/#businesses"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary/95 text-white px-8 py-4 text-xs uppercase tracking-wider font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              Explore Our Divisions
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="mailto:sales@manasavetpharma.com"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border border-surface hover:bg-surface text-text-dark px-8 py-4 text-xs uppercase tracking-wider font-semibold transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
