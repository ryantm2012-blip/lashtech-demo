/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';

// Modular Luxury Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import LashStyles from './components/LashStyles';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Reviews from './components/Reviews';
import BookingForm from './components/BookingForm';
import Contact from './components/Contact';
import SocialMedia from './components/SocialMedia';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import WhatsAppChat from './components/WhatsAppChat';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');

  // Setup luxury slow-fade loader for elegant intro
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Utility to smooth scroll to exact offsets
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Callback to handle service bookings from cards
  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    scrollToSection('booking');
  };

  // Style name matching mapper to translate lash styles to booking options
  const handleSelectStyle = (styleName: string) => {
    const lowerName = styleName.toLowerCase();
    let serviceId = 'ext-hybrid'; // default hybrid fallback

    if (lowerName.includes('classic')) {
      serviceId = 'ext-classic';
    } else if (lowerName.includes('volume glam')) {
      serviceId = 'ext-volume';
    } else if (lowerName.includes('mega volume')) {
      serviceId = 'ext-mega';
    } else if (lowerName.includes('wispy')) {
      serviceId = 'ext-wispy';
    }

    handleSelectService(serviceId);
  };

  return (
    <div className="min-h-screen bg-cream-50 font-sans text-charcoal-350 antialiased overflow-x-hidden selection:bg-blush-200 selection:text-charcoal-400">
      
      {/* 1. Preloader Animation */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 bg-[#FAF6EE] z-50 flex flex-col items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center space-y-4"
            >
              {/* Spinning elegant sparkle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                className="text-gold-400 p-2"
              >
                <Sparkles className="h-10 w-10" />
              </motion.div>

              {/* Glowing branded spacing text */}
              <div className="text-center space-y-1">
                <motion.h1 
                  initial={{ letterSpacing: '0.1em' }}
                  animate={{ letterSpacing: '0.3em' }}
                  className="font-serif text-2xl sm:text-3xl font-bold text-charcoal-400 uppercase tracking-widest"
                >
                  LUXE LASH
                </motion.h1>
                <p className="font-sans text-[10px] uppercase font-light text-gold-600 tracking-widest mt-1">
                  EST. 2026 • BEAUTY SANCTUARY
                </p>
              </div>

              {/* Elegant slow growing loader line */}
              <div className="w-36 h-[1.5px] bg-charcoal-400/10 rounded-full mt-4 overflow-hidden relative">
                <motion.div
                  initial={{ left: '-100%' }}
                  animate={{ left: '100%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                  className="absolute top-0 bottom-0 w-1/2 bg-gold-400 rounded-full"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Main Site wrapper (loaded after preloader finishes) */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Navigation */}
          <Navbar onBookNowClick={() => scrollToSection('booking')} />

          {/* Home / Hero */}
          <Hero
            onBookClick={() => scrollToSection('booking')}
            onViewServicesClick={() => scrollToSection('services')}
          />

          {/* About narrative */}
          <About />

          {/* Complete Bespoke Services */}
          <Services onSelectService={handleSelectService} />

          {/* Eye Curl Lash Profiles */}
          <LashStyles onStyleClick={handleSelectStyle} />

          {/* Commitments & Strengths */}
          <WhyChooseUs />

          {/* Dynamic Portfolios with active lightbox */}
          <Gallery />

          {/* Specialized Highlighted Pricing sheets */}
          <Pricing onBookService={handleSelectService} />

          {/* Star-Rated customer reviews */}
          <Reviews />

          {/* Appointment Scheduler form */}
          <BookingForm
            selectedServiceId={selectedServiceId}
            onClearSelectedService={() => setSelectedServiceId('')}
          />

          {/* Contact directions & mock map */}
          <Contact />

          {/* Instagram interactive grid */}
          <SocialMedia onBookNow={() => scrollToSection('booking')} />

          {/* Cohesive Footer links & hours */}
          <Footer onNavClick={scrollToSection} />

          {/* Back to top scroll helper */}
          <BackToTop />

          {/* Floating interactive support Helper */}
          <WhatsAppChat />
        </motion.div>
      )}

    </div>
  );
}
