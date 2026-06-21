import { Sparkles, Calendar, Check } from 'lucide-react';

interface PricingProps {
  onBookService: (serviceId: string) => void;
}

export default function Pricing({ onBookService }: PricingProps) {
  const highlights = [
    {
      id: 'ext-classic',
      name: 'Classic Full Set',
      description: 'Elegant mimicking of high-end mascara. Delicate 1-to-1 natural extension ratio.',
      price: 350,
      duration: '90 mins',
      popular: false,
      perks: ['Perfect 1:1 ratio placement', 'Length mapping up to 14mm', 'Subtle, eye-opening finish', 'Soft matte silk fibers']
    },
    {
      id: 'ext-hybrid',
      name: 'Hybrid Lash Set',
      description: 'The golden middle. Textured fluffiness meeting individual structure definition.',
      price: 450,
      duration: '105 mins',
      popular: true,
      perks: ['Mixed classic/volume fans', 'Dynamic multi-length mapping', 'Excellent natural gap filling', 'Ideal for daily elegant drama', 'Long-lasting premium retention']
    },
    {
      id: 'ext-volume',
      name: 'Volume Glam Set',
      description: 'Handcrafted drama. Incredibly rich dark density and featherweight fluff.',
      price: 550,
      duration: '120 mins',
      popular: false,
      perks: ['Seamless 3D-5D handmade fans', 'Sultry, rich visual thickness', 'Featherweight comfortable fibers', 'Intense dark eyeliner effect']
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-cream-100/40 relative">
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-cream-50 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center justify-center space-x-2 text-gold-600 font-sans text-xs uppercase tracking-widest font-semibold">
            <Sparkles className="h-4 w-4" />
            <span>Curated Packages</span>
            <Sparkles className="h-4 w-4" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-charcoal-400">
            Fascinating Packages & Pricing
          </h2>
          <p className="font-sans text-xs text-charcoal-50 font-light">
            No premium secrets. Meticulous custom styles and safe application, broken down accurately with transparent fees.
          </p>
        </div>

        {/* Pricing Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {highlights.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-500 hover:shadow-2xl ${
                pkg.popular
                  ? 'bg-white border-2 border-gold-300 shadow-xl lg:scale-105 z-10'
                  : 'bg-white/80 border border-blush-100 shadow-sm'
              }`}
            >
              {/* Popularity Badge */}
              {pkg.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gold-400 text-cream-50 font-sans text-[10px] uppercase tracking-widest font-bold py-1.5 px-4 rounded-full shadow-md flex items-center space-x-1">
                  <Sparkles className="h-3 w-3" />
                  <span>Most Popular Set</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl font-light text-charcoal-400">
                    {pkg.name}
                  </h3>
                  <p className="font-sans text-[11px] text-[#5C504D] mt-1 font-light min-h-[32px]">
                    {pkg.description}
                  </p>
                </div>

                {/* Price and Duration */}
                <div className="py-6 border-y border-blush-100 flex items-baseline justify-between">
                  <div>
                    <span className="font-serif text-4xl font-normal text-gold-600">R{pkg.price}</span>
                    <span className="font-sans text-xs text-charcoal-50 font-light block mt-1">Full Application Set</span>
                  </div>
                  <span className="font-sans text-xs bg-gold-100/40 text-gold-700 px-3 py-1 rounded-full font-light">
                    {pkg.duration}
                  </span>
                </div>

                {/* Perks Checklist */}
                <ul className="space-y-3">
                  {pkg.perks.map((perk, index) => (
                    <li key={index} className="flex items-start space-x-3 text-xs text-charcoal-100">
                      <Check className="h-4 w-4 text-gold-500 shrink-0 mt-0.5" />
                      <span className="font-sans font-light leading-snug">{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <button
                  onClick={() => onBookService(pkg.id)}
                  className={`w-full text-center py-4 rounded-full font-sans text-xs uppercase tracking-widest font-semibold transition-all duration-300 flex items-center justify-center space-x-2 transform hover:-translate-y-0.5 cursor-pointer ${
                    pkg.popular
                      ? 'bg-charcoal-300 hover:bg-gold-500 text-cream-50 shadow-md hover:shadow-lg'
                      : 'bg-white hover:bg-[#FAF6EE] text-charcoal-200 border border-blush-200 hover:border-gold-300'
                  }`}
                >
                  <Calendar className="h-4 w-4" />
                  <span>Book {pkg.name}</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Short notice links */}
        <div className="text-center mt-12">
          <p className="font-sans text-xs text-[#5C504D] font-light">
            Need minor infills following some eyelash shredding? View our specialized{' '}
            <a href="#services" className="text-gold-600 underline font-semibold hover:text-gold-700">
              Lash Infills options
            </a>.
          </p>
        </div>

      </div>
    </section>
  );
}
