import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { Sparkles, Eye, Scissors, HeartCrack, ChevronRight } from 'lucide-react';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'extensions' | 'infills' | 'removal' | 'lift' | 'brows'>('extensions');

  const categories = [
    { id: 'extensions', label: 'Eyelash Extensions', icon: <Eye className="h-4 w-4" /> },
    { id: 'infills', label: 'Lash Infills', icon: <Sparkles className="h-4 w-4" /> },
    { id: 'removal', label: 'Lash Removal', icon: <HeartCrack className="h-4 w-4" /> },
    { id: 'lift', label: 'Lash Lift & Tint', icon: <ChevronRight className="h-4 w-4" /> },
    { id: 'brows', label: 'Brow Artistry', icon: <Scissors className="h-4 w-4 text-xs" /> },
  ] as const;

  const filteredServices = activeCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-cream-100/40 relative">
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-cream-50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center justify-center space-x-2 text-gold-600 font-sans text-xs uppercase tracking-widest font-semibold">
            <Sparkles className="h-4 w-4 text-gold-400" />
            <span>Our Bespoke Catalog</span>
            <Sparkles className="h-4 w-4 text-gold-400" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-charcoal-400">
            Lash & Brow Care Treatments
          </h2>
          <p className="font-sans text-sm text-charcoal-50 font-light leading-relaxed max-w-xl mx-auto">
            Each treatment is fully customized using medical-grade adhesives, breathable lightweight fibers, and expert geometry framing techniques to optimize skin and lash health.
          </p>
        </div>

        {/* Category Tabs list */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center space-x-2 px-5 py-3 rounded-full text-xs font-medium uppercase tracking-widest transition-all duration-300 pointer-events-auto cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-charcoal-300 text-cream-50 shadow-md'
                  : 'bg-white hover:bg-blush-105 border border-blush-200 text-charcoal-100'
              }`}
            >
              {cat.icon}
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Services Grid with smooth transition */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white rounded-2xl p-8 border border-blush-100 flex flex-col justify-between hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 relative overflow-hidden"
              >
                {/* Decorative gold shimmer edge */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  {/* Category Stamp */}
                  <span className="font-sans text-[10px] uppercase tracking-widest font-semibold text-gold-600 bg-gold-100/50 px-2.5 py-1 rounded-md inline-block mb-4">
                    {service.category === 'extensions' && 'Lash Extensions'}
                    {service.category === 'infills' && 'Infills Maintenance'}
                    {service.category === 'removal' && 'Safe Removal'}
                    {service.category === 'lift' && 'Lash Lift & Tint'}
                    {service.category === 'brows' && 'Brow Artistry'}
                  </span>

                  {/* Service Title */}
                  <h3 className="font-serif text-2xl font-light text-charcoal-400 mb-2 truncate group-hover:text-gold-700 transition-colors duration-300">
                    {service.name}
                  </h3>

                  {/* Price & Duration */}
                  <div className="flex items-baseline space-x-3 mb-4">
                    <span className="font-serif text-3xl font-normal text-gold-600">R{service.price}</span>
                    {service.duration && (
                      <span className="font-sans text-xs text-charcoal-50 font-light border-l border-blush-200 pl-3">
                        {service.duration}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs text-[#5C504D] font-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Booking Button */}
                <button
                  onClick={() => onSelectService(service.id)}
                  className="w-full text-center py-3 rounded-xl border border-blush-200 hover:border-gold-400 font-sans text-xs uppercase tracking-widest font-semibold text-charcoal-200 hover:text-[#AA8B56] hover:bg-gold-100/20 transition-all duration-300 cursor-pointer"
                >
                  Book This Service
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Extra notice box */}
        <div className="mt-16 bg-white/60 border border-blush-200 rounded-2xl p-6 text-center max-w-2xl mx-auto">
          <p className="font-sans text-xs text-charcoal-50 italic">
            *Need customized styling? Our lash technicians carry out 1-on-1 consultations before every appointment to guide your style curls (J, B, C, CC, D, L) and lash thicknesses.
          </p>
        </div>

      </div>
    </section>
  );
}
