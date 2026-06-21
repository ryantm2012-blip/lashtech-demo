import { LASH_STYLES } from '../data';
import { Eye, Sparkles } from 'lucide-react';

interface LashStylesProps {
  onStyleClick: (styleName: string) => void;
}

export default function LashStyles({ onStyleClick }: LashStylesProps) {
  return (
    <section id="styles" className="py-24 bg-cream-50 relative overflow-hidden">
      
      {/* Decorative floral blush blur circles */}
      <div className="absolute top-24 -left-12 w-96 h-96 bg-blush-100 rounded-full blur-3xl opacity-40 pointer-events-none" />
      <div className="absolute bottom-12 -right-12 w-96 h-96 bg-gold-200/20 rounded-full blur-3xl opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center justify-center space-x-2 text-gold-600 font-sans text-xs uppercase tracking-widest font-semibold">
            <Sparkles className="h-4 w-4" />
            <span>Discover Your Signature Gaze</span>
            <Sparkles className="h-4 w-4" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-charcoal-400">
            Lash Style Profiles
          </h2>
          <p className="font-sans text-sm text-charcoal-50 font-light max-w-lg mx-auto">
            From whispering elegance to breathtaking dark drama, find the perfect lash blueprint to sculpt and elevate your look.
          </p>
        </div>

        {/* Styles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {LASH_STYLES.map((style) => (
            <div
              key={style.id}
              className="group bg-white rounded-2xl overflow-hidden border border-blush-100 shadow-sm flex flex-col justify-between hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500"
            >
              <div>
                {/* Image & Zoom layout */}
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
                  <img
                    src={style.image}
                    alt={style.name}
                    className="w-full h-full object-cover object-center transform group-hover:scale-108 transition-transform duration-700 brightness-[0.98]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle luxurious overlay gradient on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  
                  {/* Instant Style preview icon */}
                  <div className="absolute bottom-4 left-4 text-cream-50 font-serif text-xs uppercase tracking-widest flex items-center space-x-1.5 z-10">
                    <Eye className="h-4 w-4 text-gold-300" />
                    <span>Lash Profile</span>
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-8 space-y-4">
                  <h3 className="font-serif text-2xl font-light text-charcoal-400 group-hover:text-gold-700 transition-colors duration-300">
                    {style.name}
                  </h3>
                  
                  <p className="font-sans text-xs text-[#5C504D] leading-relaxed font-light">
                    {style.description}
                  </p>

                  {/* Highlights list badges */}
                  <div className="pt-4 border-t border-blush-100/50 space-y-2">
                    <span className="font-sans text-[10px] uppercase font-bold text-gold-600 tracking-wider block">Features:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {style.features.map((feat, index) => (
                        <span
                          key={index}
                          className="font-sans text-[10px] text-charcoal-100 bg-[#FAF6EE] px-2.5 py-1 rounded-full border border-blush-100"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-8 pb-8">
                <button
                  onClick={() => onStyleClick(style.name)}
                  className="w-full text-center bg-[#FAF6EE] group-hover:bg-charcoal-300 text-[#5C504D] group-hover:text-cream-50 font-sans text-xs uppercase tracking-widest font-semibold py-3 px-4 rounded-xl border border-blush-200 transition-all duration-300 cursor-pointer"
                >
                  Request This Style
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
