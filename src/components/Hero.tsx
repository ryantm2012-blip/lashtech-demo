import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

import wispyFoxEyeImg from '../assets/images/wispy_fox_eye_1782062572506.jpg';
import fullVolumeGlamImg from '../assets/images/full_volume_glam_1782062590771.jpg';
import megaVolumeDramaticImg from '../assets/images/mega_volume_dramatic_1782062605016.jpg';
import naturalClassicImg from '../assets/images/natural_classic_look_1782062623310.jpg';
import softHybridImg from '../assets/images/soft_hybrid_look_1782062639894.jpg';
import precisionClassicSetImg from '../assets/images/precision_classic_set_1782062696629.jpg';

interface HeroProps {
  onBookClick: () => void;
  onViewServicesClick: () => void;
}

export default function Hero({ onBookClick, onViewServicesClick }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-cream-50"
    >
      {/* Background Collage of Eyelashes */}
      <div className="absolute inset-0 z-0 grid grid-cols-2 md:grid-cols-3 gap-3 p-3 bg-cream-50 scale-102 select-none pointer-events-none opacity-[0.22] md:opacity-[0.25]">
        <div className="relative overflow-hidden rounded-xl bg-cream-100 shadow-sm border border-blush-100/20">
          <img src={naturalClassicImg} alt="Natural Classic Lash" className="w-full h-full object-cover filter saturate-[0.8] brightness-[1.02]" />
        </div>
        <div className="relative overflow-hidden rounded-xl bg-cream-100 shadow-sm border border-blush-100/20">
          <img src={softHybridImg} alt="Soft Hybrid Lash" className="w-full h-full object-cover filter saturate-[0.8] brightness-[1.02]" />
        </div>
        <div className="relative overflow-hidden rounded-xl bg-cream-100 shadow-sm border border-blush-100/20">
          <img src={fullVolumeGlamImg} alt="Full Volume Glam" className="w-full h-full object-cover filter saturate-[0.8] brightness-[1.02]" />
        </div>
        <div className="relative overflow-hidden rounded-xl bg-cream-100 shadow-sm border border-blush-100/20">
          <img src={megaVolumeDramaticImg} alt="Mega Volume Lash" className="w-full h-full object-cover filter saturate-[0.8] brightness-[1.02]" />
        </div>
        <div className="relative overflow-hidden rounded-xl bg-cream-100 shadow-sm border border-blush-100/20">
          <img src={wispyFoxEyeImg} alt="Wispy Fox Eye Lash" className="w-full h-full object-cover filter saturate-[0.8] brightness-[1.02]" />
        </div>
        <div className="relative overflow-hidden rounded-xl bg-cream-100 shadow-sm border border-blush-100/20">
          <img src={precisionClassicSetImg} alt="Precision Classic Lash" className="w-full h-full object-cover filter saturate-[0.8] brightness-[1.02]" />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-cream-50 via-cream-50/90 to-transparent lg:to-cream-50/10 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-t from-cream-50 via-transparent to-transparent z-[1]" />

      {/* Hero Content Grid */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-2xl">
          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 bg-blush-100/80 backdrop-blur-sm border border-blush-200 px-4 py-1.5 rounded-full mb-6"
          >
            <Sparkles className="h-4 w-4 text-gold-500" />
            <span className="font-sans text-xs font-semibold uppercase tracking-widest text-charcoal-100">
              Cape Town's Premier Lash Lounge
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight text-charcoal-400 leading-none mb-6"
          >
            Wake Up <br />
            <span className="font-serif italic font-normal text-gold-600 block sm:inline">Beautiful</span> <br className="hidden sm:inline" />
            Every Day.
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-base sm:text-lg text-charcoal-50 lg:text-charcoal-100 font-light leading-relaxed tracking-wide mb-10 max-w-lg"
          >
            Luxury eyelash extensions, lifts, and beauty treatments designed to enhance your natural glow. Experience clinical precision wrapped in exquisite comfort.
          </motion.p>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              id="btn-hero-book"
              onClick={onBookClick}
              className="bg-charcoal-300 hover:bg-gold-500 text-cream-50 font-sans text-xs font-bold uppercase tracking-widest py-4 px-8 rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl cursor-pointer text-center"
            >
              Book Appointment Now
            </button>
            
            <button
              id="btn-hero-services"
              onClick={onViewServicesClick}
              className="bg-white/80 hover:bg-blush-100 text-charcoal-300 border border-blush-200 font-sans text-xs font-bold uppercase tracking-widest py-4 px-8 rounded-full shadow-sm transition-all duration-300 flex items-center justify-center space-x-2 transform hover:-translate-y-1 hover:shadow-md cursor-pointer"
            >
              <span>View Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>

          {/* Extra Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="grid grid-cols-3 gap-6 pt-16 mt-12 border-t border-charcoal-300/10"
          >
            <div>
              <p className="font-serif text-3xl font-light text-charcoal-400">100%</p>
              <p className="font-sans text-[10px] uppercase tracking-widest text-[#5C504D] mt-1">Premium Fibers</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-light text-charcoal-400">5★</p>
              <p className="font-sans text-[10px] uppercase tracking-widest text-[#5C504D] mt-1">Over 800 Reviews</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-light text-charcoal-400">1-on-1</p>
              <p className="font-sans text-[10px] uppercase tracking-widest text-[#5C504D] mt-1">Custom Mapping</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom curved aesthetic decorative divider */}
      <div className="absolute bottom-0 left-0 right-0 h-16 w-full bg-gradient-to-t from-cream-100/30 to-transparent pointer-events-none" />
    </section>
  );
}
