'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Phone, Clock, Mail, Shield, CheckCircle, ExternalLink, ArrowRight, Dog, Heart, Tag, Fish, Bird, MessageSquare, Compass, Check, ShoppingBag, X, Download, Eye } from 'lucide-react';
import HospitalGallery from './HospitalGallery';
import { petStepGalleryTitle, petStepGallerySubtitle, petStepGalleryItems } from '../data/petStepGallery';

const SLUG = 'pet-step-integrated-supplies';

export default function PetStepSuppliesClient() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Pet Step Integrated Supplies Pvt Ltd | Wholesale Pet Food & Accessories';
  }, []);

  useEffect(() => {
    if (activeCategory !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeCategory]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveCategory(null);
      }
    };
    if (activeCategory !== null) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCategory]);

  const productCategories = [
    {
      title: 'Pet Food',
      description: 'Premium nutrition and balanced diets from leading global brands for dogs and cats. Click to view available brands & catalogs.',
      icon: Dog,
      items: ['Dry Kibble & Wet Food', 'Breed-Specific Diets', 'Puppy & Kitten Formulas', 'Therapeutic Nutrition', 'Premium Treats'],
      isInteractive: true
    },
    {
      title: 'Pet Accessories',
      description: 'Everyday essentials including bowls, toys, grooming products, leashes, collars, and more.',
      icon: Tag,
      items: ['Feeding Bowls', 'Interactive Toys', 'Leashes & Harnesses', 'Grooming Brushes', 'Collars & Beds']
    },
    {
      title: 'Aquarium Fish Food',
      description: 'High-quality fish nutrition suitable for ornamental and aquarium species. Click to view available brands & catalogs.',
      icon: Fish,
      items: ['Flake Food', 'Floating Pellets', 'Slow-Sinking Granules', 'Color Enhancing Feeds', 'Freeze-Dried Foods'],
      isInteractive: true
    },
    {
      title: 'Pet Bird Food',
      description: 'Nutritious feed blends for parrots, budgies, finches, and other companion birds. Click to view available brands & catalogs.',
      icon: Bird,
      items: ['Seed Mixtures', 'Nutritional Pellets', 'Breeding Blends', 'Fortified Treats', 'Mineral Supplements'],
      isInteractive: true
    }
  ];

  const categoryBrands: Record<string, { name: string; specialty: string; description: string; catalogPath: string }[]> = {
    'Pet Food': [
      {
        name: 'Bowlers & Purrfeto',
        specialty: 'Premium Pet Food & Treat Brochure',
        description: 'Complete nutrient-rich formula designed for balanced growth, performance, and general vitality.',
        catalogPath: '/catalogs/Bowlers%20%26%20Purrfeto%20Combine%20Brochure_07.11.2025_Low%20Report.1_ctc_low_compressed%20(1).pdf'
      },
      {
        name: 'Pet Food & Care Detailer',
        specialty: 'Comprehensive Pet Care & Food Catalog',
        description: 'Detailed wholesale product listings for premium companion animal feeds and daily wellness supplies.',
        catalogPath: '/catalogs/pet%20food.pdf'
      },
      {
        name: 'Signature Pet Food',
        specialty: 'Super-Premium Pet Food Catalog',
        description: 'Naturally formulated premium nutrition for optimal health and companion longevity.',
        catalogPath: '/catalogs/signature%20pet%20food.pdf'
      }
    ],
    'Aquarium Fish Food': [
      {
        name: 'Fish Food Folding Catalogue',
        specialty: 'Ornamental Fish & Aquatic Nutrition',
        description: 'Comprehensive list of premium fish feed solutions, flakes, pellets, and specialized diets.',
        catalogPath: '/catalogs/Fish%20food%20.pdf'
      }
    ],
    'Pet Bird Food': [
      {
        name: 'Bird Food Catalogue',
        specialty: 'Avian Seed Blends & Fortified Feeds',
        description: 'High-quality seed mixtures, specialized treats, and nutrient blends for bird care.',
        catalogPath: '/catalogs/Bird%20food.pdf'
      }
    ]
  };

  const whyChooseUs = [
    {
      title: 'Extensive Product Range',
      description: 'We offer a comprehensive selection of food and accessories for various pet categories.'
    },
    {
      title: 'Reliable Wholesale Supply',
      description: 'Dependable inventory management and timely delivery to keep your business stocked.'
    },
    {
      title: 'Competitive Pricing',
      description: 'Attractive B2B pricing models to maximize your retail margins.'
    },
    {
      title: 'Trusted Business Partnerships',
      description: 'A customer-centric approach focusing on long-term growth and success.'
    }
  ];

  return (
    <div className="w-full space-y-16 pb-16 bg-brand-bg text-text-dark select-none">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[55vh] min-h-[400px] overflow-hidden bg-zinc-950 flex items-center justify-center">
        <Image
          src="/gallery/pet-step/hero.webp"
          alt="Pet Step Integrated Supplies wholesale pet products and supplies showcase"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45 scale-103 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/45 to-transparent" />
        
        <div className="relative mx-auto max-w-5xl px-4 text-center space-y-6 text-white">
          <motion.span 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary px-4 py-1 text-xs uppercase tracking-widest font-bold font-mono"
          >
            WHOLESALE DIVISION
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-bold leading-tight tracking-tight"
          >
            Pet Step Integrated Supplies Pvt Ltd
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3"
          >
            <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed font-semibold">
              Your Trusted Wholesale Partner for Premium Pet Foods & Accessories.
            </p>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-xl mx-auto leading-relaxed">
              Supplying quality products for dogs, cats, birds, and aquarium fish to businesses across the region.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 pt-2"
          >
            <a 
              href="tel:+918951445659"
              className="rounded-full bg-primary hover:bg-primary/95 text-white px-8 py-3 text-xs uppercase tracking-wider font-semibold shadow-md transition-transform hover:scale-103 inline-flex items-center gap-2"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <a 
              href="mailto:petstepsmg.24@gmail.com"
              className="rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white px-8 py-3 text-xs uppercase tracking-wider font-semibold transition-colors inline-flex items-center gap-2"
            >
              <Mail className="h-4 w-4" />
              Send Enquiry via Email
            </a>
          </motion.div>
        </div>
      </section>

      {/* Main content grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* 2. ABOUT SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start border-b border-surface pb-12">
          <div className="lg:col-span-2 space-y-4">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <h2 className="font-serif text-3xl font-bold text-text-dark border-b border-surface pb-3">
                Wholesale Excellence in the Pet Industry
              </h2>
              <p className="text-sm text-text-light leading-relaxed">
                Pet Step Integrated Supplies Pvt Ltd is committed to providing reliable wholesale solutions for pet businesses. With an extensive product portfolio covering pet nutrition and accessories, the company supports pet stores, veterinary hospitals, and distributors with high-quality products and dependable service.
              </p>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full h-[320px] relative rounded-2xl overflow-hidden border border-surface/20 shadow-sm"
          >
            <Image 
              src="/gallery/pet-step/about.webp"
              alt="Pet Step Integrated Supplies wholesale distribution warehouse"
              fill
              sizes="(max-w-1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-300 hover:scale-103"
            />
          </motion.div>
        </div>

        {/* 3. PRODUCT CATEGORIES SECTION */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary px-4 py-1 text-xs uppercase tracking-widest font-mono font-bold">
              Product Categories
            </span>
            <h3 className="font-serif text-3xl font-bold text-text-dark">
              Supplies Portfolio
            </h3>
            <p className="text-xs sm:text-sm text-text-light leading-relaxed font-medium">
              We distribute premium companion nutrition and accessories suited for regional veterinary clinics, dedicated retail pet stores, and companion trade networks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((cat, index) => {
              const IconComponent = cat.icon;
              return (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  onClick={cat.isInteractive ? () => setActiveCategory(cat.title) : undefined}
                  role={cat.isInteractive ? 'button' : undefined}
                  tabIndex={cat.isInteractive ? 0 : undefined}
                  className={`p-6 rounded-2xl bg-white border border-surface/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full group ${
                    cat.isInteractive ? 'cursor-pointer hover:border-primary/45 focus:outline-none focus:ring-2 focus:ring-primary/20' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-105 transition-transform duration-300">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      {cat.isInteractive && (
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-0.5 rounded-full animate-pulse">
                          Catalogs Available
                        </span>
                      )}
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-serif text-lg font-bold text-text-dark">
                        {cat.title}
                      </h4>
                      <p className="text-xs text-text-light leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-4 border-t border-surface/20">
                      {cat.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-text-light font-medium leading-none">
                          <span className="h-4.5 w-4.5 rounded-full bg-accent/15 border border-accent/20 flex items-center justify-center shrink-0">
                            <Check className="h-3 w-3 text-accent" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {cat.isInteractive && (
                      <div className="pt-2 flex justify-end text-xs font-semibold text-primary group-hover:translate-x-0.5 transition-transform duration-300 items-center gap-1">
                        <span>View Brands & Catalogs</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 4. WHY CHOOSE PET STEP SECTION */}
        <div className="space-y-8 border-t border-surface pt-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary/15 border border-secondary/25 text-secondary px-4 py-1 text-xs uppercase tracking-widest font-mono font-bold">
              Why Partner With Us
            </span>
            <h3 className="font-serif text-3xl font-bold text-text-dark">
              Reliable B2B Partner
            </h3>
            <p className="text-xs sm:text-sm text-text-light leading-relaxed font-medium">
              We assist companion stores and veterinary networks with secure product supplies and professional logistics profiles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="p-5 rounded-lg bg-surface/20 border border-surface/20 space-y-2"
              >
                <h4 className="text-xs uppercase tracking-wider font-bold text-primary flex items-center gap-1.5">
                  <Shield className="h-4 w-4 text-primary" />
                  {item.title}
                </h4>
                <p className="text-xs text-text-light leading-normal">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </section>

      {/* Virtual Store Tour Section */}
      <HospitalGallery
        title={petStepGalleryTitle}
        subtitle={petStepGallerySubtitle}
        items={petStepGalleryItems}
        showCaptions={false}
        loop={true}
        dragFree={true}
        autoplay={true}
        autoplayDelay={4000}
        showDots={true}
      />

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">

        {/* 5. CONTACT & 6. GOOGLE MAPS SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="w-full border-t border-surface pt-12 space-y-12"
        >
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent px-4 py-1 text-xs uppercase tracking-widest font-mono font-bold">
              <MapPin className="h-3.5 w-3.5" />
              Contact Details
            </span>
            <h3 className="font-serif text-3xl font-bold text-text-dark">
              Visit or Get in Touch
            </h3>
            <p className="text-xs sm:text-sm text-text-light leading-relaxed font-medium">
              Reach out to our wholesale distribution team for product availability, catalog enquiries, and account setup.
            </p>
          </div>

          <div className="flex justify-center w-full">
            {/* Store Contact details Card */}
            <div className="max-w-2xl w-full flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-surface/20 border border-surface/30 shadow-sm transition-all duration-300 hover:shadow-md space-y-8">
              <div className="space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-text-dark">
                    Pet Step Integrated Supplies Pvt Ltd
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/5 text-primary border border-primary/15 text-xs font-semibold">
                    Wholesale Distributor
                  </span>
                </div>
                <p className="text-xs text-text-light leading-relaxed">
                  We distribute premium pet food, birds feed, and companion accessories directly to licensed pet stores, veterinary practices, and local trade operations.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Address Tile */}
                <div className="p-4 rounded-xl bg-surface/30 border border-surface/30 space-y-2.5 sm:col-span-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-primary flex items-center gap-1.5 font-mono">
                    <MapPin className="h-4 w-4" />
                    Distribution Centre
                  </span>
                  <div className="text-xs text-text-dark leading-relaxed font-sans font-medium">
                    Shivamogga, Karnataka, India
                  </div>
                </div>

                {/* Phone Line Tile */}
                <div className="p-4 rounded-xl bg-surface/30 border border-surface/30 space-y-2.5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-primary flex items-center gap-1.5 font-mono">
                    <Phone className="h-4 w-4" />
                    Contact Numbers
                  </span>
                  <div className="space-y-1">
                    <a 
                      href="tel:+918951445659" 
                      className="text-xs text-text-dark font-mono block hover:text-primary transition-colors hover:underline"
                    >
                      +91 89514 45659
                    </a>
                    <a 
                      href="tel:+919113266223" 
                      className="text-xs text-text-dark font-mono block hover:text-primary transition-colors hover:underline"
                    >
                      +91 91132 66223
                    </a>
                  </div>
                </div>

                {/* Email & Hours Tile */}
                <div className="p-4 rounded-xl bg-surface/30 border border-surface/30 space-y-2.5">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-primary flex items-center gap-1.5 font-mono">
                    <Mail className="h-4 w-4" />
                    Email / Hours
                  </span>
                  <a 
                    href="mailto:petstepsmg.24@gmail.com" 
                    className="text-xs text-text-dark font-mono block hover:text-primary transition-colors hover:underline"
                  >
                    petstepsmg.24@gmail.com
                  </a>
                  <span className="text-[10px] text-text-light font-sans block leading-none pt-1">
                    Mon – Sat: 9:30 AM – 7:00 PM
                  </span>
                </div>
              </div>

              {/* Available Services */}
              <div className="space-y-3.5 p-4 rounded-xl bg-surface/30 border border-surface/30">
                <span className="text-[10px] uppercase font-bold tracking-wider text-accent flex items-center gap-1.5 font-mono">
                  <ShoppingBag className="h-4 w-4" />
                  Available Services
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {['Distribution', 'B2B Logistics', 'Sourcing'].map((service, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs text-text-dark leading-none font-semibold">
                      <span className="h-4.5 w-4.5 rounded-full bg-accent/15 border border-accent/20 flex items-center justify-center shrink-0">
                        <Check className="h-3 w-3 text-accent" />
                      </span>
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 7. FINAL CTA SECTION */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-8 sm:p-12 rounded-3xl bg-[#FAF7F2] border border-surface/50 shadow-sm text-center space-y-6 max-w-4xl mx-auto"
        >
          <div className="space-y-3">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-text-dark">
              Partner With Pet Step Integrated Supplies
            </h3>
            <p className="text-xs sm:text-sm text-text-light leading-relaxed max-w-xl mx-auto">
              Looking for a reliable wholesale supplier for premium pet foods and accessories? Connect with our team today.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+918951445659"
              className="rounded-full bg-primary hover:bg-primary/95 text-brand-bg px-8 py-3.5 text-xs uppercase tracking-wider font-semibold shadow-md transition-transform hover:scale-103"
            >
              Call Us
            </a>
            <a
              href="mailto:petstepsmg.24@gmail.com?subject=Wholesale%20Enquiry%20-%20Pet%20Step%20Integrated%20Supplies"
              className="rounded-full border border-surface hover:bg-surface px-8 py-3.5 text-xs uppercase tracking-wider font-semibold transition-colors"
            >
              Send an Enquiry
            </a>
          </div>
        </motion.section>

      </section>

      {/* Brands Dialog Modal */}
      <AnimatePresence>
        {activeCategory !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCategory(null)}
              className="absolute inset-0 bg-zinc-950/75 backdrop-blur-sm"
            />

            {/* Modal Dialog Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto bg-[#FAF7F2] rounded-3xl border border-surface/50 shadow-2xl p-6 sm:p-8 md:p-10 focus:outline-none flex flex-col space-y-6"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveCategory(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 h-9 w-9 rounded-full bg-white border border-surface/40 flex items-center justify-center text-text-light hover:text-text-dark hover:shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/30"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Header */}
              <div className="space-y-2 pr-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary px-3.5 py-0.5 text-[10px] uppercase tracking-widest font-mono font-bold">
                  B2B Distribution Catalogs
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-text-dark leading-tight">
                  Premium {activeCategory} Brands
                </h2>
                <p className="text-xs sm:text-sm text-text-light max-w-2xl leading-relaxed">
                  We distribute premium {activeCategory.toLowerCase()} products directly to regional clinics and companion stores. Select a brand below to view its wholesale product catalog.
                </p>
              </div>

              {/* Brands Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-surface/20">
                {(categoryBrands[activeCategory] || []).map((brand) => (
                  <div
                    key={brand.name}
                    className="p-5 rounded-2xl bg-white border border-surface/40 flex flex-col justify-between space-y-4 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-lg font-bold text-text-dark tracking-wide">
                          {brand.name}
                        </span>
                        <span className="text-[9px] font-mono uppercase tracking-wider text-accent bg-accent/15 px-2.5 py-0.5 rounded-full font-bold">
                          {brand.specialty}
                        </span>
                      </div>
                      <p className="text-xs text-text-light leading-relaxed">
                        {brand.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-surface/20 flex justify-between items-center">
                      <span className="text-[10px] text-text-light font-mono font-semibold">
                        PDF CATALOG
                      </span>
                      <a
                        href={brand.catalogPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary hover:bg-primary/95 text-white px-4 py-2 text-xs font-semibold shadow-sm transition-all duration-300"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Catalog
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
