'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Hero from '../../components/connect/Hero';
import QuickActions from '../../components/connect/QuickActions';
import BusinessGrid from '../../components/connect/BusinessGrid';
import StatsSection from '../../components/connect/StatsSection';
import BenefitsSection from '../../components/connect/BenefitsSection';
import CommunitySection from '../../components/connect/CommunitySection';
import ContactSection from '../../components/connect/ContactSection';
import ConnectFooter from '../../components/connect/Footer';

export default function ConnectPage() {
  // Reference hooks for scrolling triggers
  const exploreRef = useRef<HTMLDivElement>(null);
  const communityRef = useRef<HTMLDivElement>(null);

  // Centralized Analytics Event Callback Tracker
  const trackClick = (eventName: string, params: Record<string, any> = {}) => {
    // Development console logger
    console.log(`[Analytics Event] "${eventName}" triggered:`, {
      timestamp: new Date().toISOString(),
      url: window.location.href,
      userAgent: navigator.userAgent,
      ...params
    });

    // Check if Google Analytics / gtag is configured on the window and forward the event dynamically
    if (typeof window !== 'undefined' && (window as any).gtag) {
      try {
        (window as any).gtag('event', eventName.replace(/\s+/g, '_').toLowerCase(), params);
      } catch (err) {
        console.error('Error forwarding event to Google Analytics:', err);
      }
    }
  };

  // Setup Time on Page & Scroll Depth Trackers
  useEffect(() => {
    // 1. Session Duration tracking (Time on Page)
    const timeMilestones = [10, 30, 60, 180, 300]; // in seconds
    const activeTimers: NodeJS.Timeout[] = [];

    timeMilestones.forEach(seconds => {
      const timer = setTimeout(() => {
        trackClick('Time on Page', { duration_seconds: seconds });
      }, seconds * 1000);
      activeTimers.push(timer);
    });

    // 2. Scroll Depth tracking
    const scrollMilestones = new Set([25, 50, 75, 100]);
    const triggeredMilestones = new Set<number>();

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      if (docHeight <= 0) return;

      const pct = Math.round((scrollTop / docHeight) * 100);

      scrollMilestones.forEach(milestone => {
        if (pct >= milestone && !triggeredMilestones.has(milestone)) {
          triggeredMilestones.add(milestone);
          trackClick('Scroll Depth', { percentage: milestone });
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      activeTimers.forEach(clearTimeout);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="flex-1 w-full min-h-screen flex flex-col justify-between bg-brand-bg text-text-dark selection:bg-primary/20">
      
      {/* 1. Hero Landing Block */}
      <Hero 
        onExploreClick={() => scrollToSection(exploreRef)} 
        onJoinClick={() => scrollToSection(communityRef)}
        trackClick={trackClick}
      />

      {/* Main content body */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 space-y-24 flex-1">
        
        {/* 2. Quick Action Shortcut Grid */}
        <QuickActions trackClick={trackClick} />

        {/* 3. Business Divisions Section */}
        <div ref={exploreRef} className="scroll-mt-6">
          <BusinessGrid trackClick={trackClick} />
        </div>

        {/* 4. Statistics Showcase */}
        <StatsSection />

        {/* 5. Value Proposition / Benefits Section */}
        <BenefitsSection />

        {/* 6. Future Ready Community & Loyalty Portal */}
        <div ref={communityRef} className="scroll-mt-6">
          <CommunitySection />
        </div>

        {/* 7. Contact Details and directions */}
        <ContactSection trackClick={trackClick} />
        
      </div>

      {/* 8. Minimalist Footer */}
      <ConnectFooter />
    </div>
  );
}
