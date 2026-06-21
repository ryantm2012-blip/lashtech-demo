import { Award, ShieldCheck, CheckCircle2, Clock, Smile, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Award className="h-6 w-6 text-gold-500" />,
      title: 'Certified Lash Technician',
      desc: 'Trained by industry-certified global master educators. Meticulous lash-by-lash placement mechanics.'
    },
    {
      icon: <CheckCircle2 className="h-6 w-6 text-gold-500" />,
      title: 'High-Quality Lash Products',
      desc: 'Ultra-lightweight premium Korean silk and faux-mink. Breathable materials safe for skin tissue.'
    },
    {
      icon: <ShieldCheck className="h-6 w-6 text-gold-500" />,
      title: 'Safe & Hygienic Application',
      desc: 'Strict hospital-grade sterilization protocols. Individually opened sterilized disposable micro-brushes.'
    },
    {
      icon: <Clock className="h-6 w-6 text-gold-500" />,
      title: 'Long-Lasting Results',
      desc: 'Expert retention strategies. Lashes are engineered to last up to 4-6 weeks with appropriate upkeep.'
    },
    {
      icon: <Smile className="h-6 w-6 text-gold-500" />,
      title: 'Comfortable Experience',
      desc: 'Lay back on pressure-relieving orthodontic foam massage beds with memory contours and warm blankets.'
    },
    {
      icon: <Sparkles className="h-6 w-6 text-gold-500" />,
      title: 'Personalized Lash Mapping',
      desc: 'Scientific calculation of your facial anatomy to determine custom curls, lengths, and widths for structural safety.'
    }
  ];

  return (
    <section className="py-24 bg-cream-100/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="font-sans text-xs uppercase tracking-widest text-gold-600 font-semibold bg-blush-100 px-3 py-1 rounded-full">
            Our Luxury Commitment
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-charcoal-400">
            Why Choose Luxe Lash Lounge?
          </h2>
          <p className="font-sans text-xs text-charcoal-50 font-light leading-relaxed max-w-md mx-auto">
            Experience premium service where client safety, precision styling, and customized beautiful results are at the core of what we do.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="group bg-white p-8 rounded-2xl border border-blush-100 hover:border-gold-300 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Icon wrapper inside subtle circle */}
                <div className="w-12 h-12 rounded-full bg-gold-100/40 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {feat.icon}
                </div>
                
                <h3 className="font-serif text-xl font-semibold text-charcoal-400">
                  {feat.title}
                </h3>
                
                <p className="font-sans text-xs text-charcoal-50 font-light leading-relaxed">
                  {feat.desc}
                </p>
              </div>

              {/* Little cute indicator stamp */}
              <div className="pt-4 mt-4 border-t border-blush-50 flex items-center justify-between text-[10px] text-gold-600 font-semibold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>Gold Certified Standard</span>
                <Sparkles className="h-3 w-3" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
