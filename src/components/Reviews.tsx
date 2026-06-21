import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevReview = () => {
    setActiveIndex(prev => (prev > 0 ? prev - 1 : TESTIMONIALS.length - 1));
  };

  const nextReview = () => {
    setActiveIndex(prev => (prev < TESTIMONIALS.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="reviews" className="py-24 bg-cream-50 relative overflow-hidden">
      {/* Decorative vector background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-blush-100/30 to-gold-100/30 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center justify-center space-x-2 text-gold-600 font-sans text-xs uppercase tracking-widest font-semibold">
            <Star className="h-4 w-4 fill-gold-500 text-gold-500" />
            <span>Salon Love & Feedback</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-charcoal-400">
            Reviews from Restored Beauty Clients
          </h2>
          <p className="font-sans text-xs text-charcoal-50 font-light">
            Read real, unfiltered testimonials written directly by guests after their premium 1-on-1 eyelash treatment sessions in Cape Town.
          </p>
        </div>

        {/* Carousel layout for client reviews */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-blush-100 p-8 sm:p-14 shadow-xl relative">
          
          {/* Quote decorative icon */}
          <div className="absolute top-8 right-8 text-blush-200/50">
            <Quote className="h-16 w-16 rotate-180" />
          </div>

          <div className="min-h-[220px] flex flex-col justify-between">
            
            {/* Reviews display with slide/fade animation */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* 5 gold stars */}
                <div className="flex space-x-1">
                  {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-gold-400 text-gold-400" />
                  ))}
                </div>

                {/* Testimonial quote text */}
                <p className="font-serif text-xl sm:text-2xl font-light text-charcoal-400 italic leading-relaxed">
                  "{TESTIMONIALS[activeIndex].text}"
                </p>

                {/* Author and service metadata */}
                <div className="flex items-center space-x-4 pt-4 border-t border-blush-50">
                  <div className="w-12 h-12 rounded-full bg-blush-100 flex items-center justify-center font-serif text-lg font-bold text-gold-600 select-none">
                    {TESTIMONIALS[activeIndex].author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-serif text-base font-semibold text-charcoal-400">
                      {TESTIMONIALS[activeIndex].author}
                    </h4>
                    <div className="flex items-center space-x-2 text-[11px] text-[#5C504D]">
                      <span className="font-sans font-semibold text-gold-600">
                        {TESTIMONIALS[activeIndex].service}
                      </span>
                      <span>• Verified Client</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider arrows navigation */}
            <div className="flex items-center justify-between pt-10 mt-6 border-t border-blush-50">
              {/* Index indicator */}
              <span className="font-sans text-xs uppercase tracking-widest text-charcoal-50">
                0{activeIndex + 1} <span className="opacity-40">/</span> 0{TESTIMONIALS.length}
              </span>

              {/* Action buttons */}
              <div className="flex space-x-2">
                <button
                  onClick={prevReview}
                  className="p-3.5 rounded-full bg-[#FAF6EE] hover:bg-blush-200 text-[#5C504D] transition-colors duration-300 pointer-events-auto cursor-pointer border border-blush-101"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={nextReview}
                  className="p-3.5 rounded-full bg-[#FAF6EE] hover:bg-blush-200 text-[#5C504D] transition-colors duration-300 pointer-events-auto cursor-pointer border border-blush-101"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
