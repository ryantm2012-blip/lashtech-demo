import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_IMAGES } from '../data';
import { Sparkles, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = ['All', 'Lash Extensions', 'Brows & Eyes', 'Studio Experience', 'Process', 'Client Selfies'];

  const filteredImages = activeFilter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeFilter);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <section id="gallery" className="py-24 bg-cream-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center justify-center space-x-2 text-gold-600 font-sans text-xs uppercase tracking-widest font-semibold">
            <Sparkles className="h-4 w-4" />
            <span>Salon Portfolios</span>
            <Sparkles className="h-4 w-4" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-charcoal-400">
            Luxe Lash Gallery
          </h2>
          <p className="font-sans text-xs text-charcoal-50 font-light">
            Meticulously detailed client close-ups, before-and-after transformations, and the serene sanctuary of our Cape Town salon.
          </p>
        </div>

        {/* Filter categories pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-3xl mx-auto">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-[11px] font-medium uppercase tracking-widest transition-all duration-300 pointer-events-auto cursor-pointer ${
                activeFilter === filter
                  ? 'bg-gold-500 text-cream-50 shadow-sm'
                  : 'bg-white hover:bg-blush-101 border border-blush-200 text-charcoal-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Image Grid with animation */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, index) => {
              // find absolute index in filteredImages to map back to lightbox
              return (
                <motion.div
                  layout
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setLightboxIndex(index)}
                  className="group relative cursor-pointer aspect-square rounded-2xl overflow-hidden border border-blush-100/50 shadow-sm"
                >
                  {/* Photo tag */}
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-700 brightness-[0.98]"
                    referrerPolicy="no-referrer"
                  />

                  {/* Elegant Golden Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-500/80 via-charcoal-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10" />

                  {/* Hover visual details */}
                  <div className="absolute bottom-6 left-6 right-6 text-cream-50 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 z-20 space-y-1">
                    <span className="font-sans text-[9px] uppercase tracking-wider font-semibold text-gold-300">
                      {img.category}
                    </span>
                    <h4 className="font-serif text-lg font-light">{img.title}</h4>
                    <div className="pt-2 flex items-center space-x-1.5 text-[10px] uppercase font-bold tracking-widest text-[#F1E5D1]">
                      <Eye className="h-3 w-3" />
                      <span>View Full Image</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal overlay */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-charcoal-900/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
            >
              <div 
                className="relative max-w-4xl w-full flex flex-col items-center justify-center"
                onClick={e => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="absolute -top-12 right-0 text-white hover:text-gold-400 p-2 transition-colors cursor-pointer"
                >
                  <X className="h-8 w-8" />
                </button>

                {/* Left Arrow */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 z-50 text-white/70 hover:text-white bg-black/40 hover:bg-black/60 p-3 rounded-full transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                {/* Main Expanded Image */}
                <div className="bg-charcoal-500 rounded-2xl overflow-hidden max-h-[80vh] flex items-center justify-center shadow-2xl border border-charcoal-400">
                  <img
                    src={filteredImages[lightboxIndex].url}
                    alt={filteredImages[lightboxIndex].title}
                    className="object-contain max-w-full max-h-[80vh]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Right Arrow */}
                <button
                  onClick={handleNext}
                  className="absolute right-4 z-50 text-white/70 hover:text-white bg-black/40 hover:bg-black/60 p-3 rounded-full transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                {/* Image Details stamp */}
                <div className="text-center mt-4 text-white space-y-1">
                  <p className="font-sans text-xs uppercase tracking-widest text-gold-400">
                    {filteredImages[lightboxIndex].category}
                  </p>
                  <h3 className="font-serif text-xl font-light">
                    {filteredImages[lightboxIndex].title}
                  </h3>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
