import { motion } from 'motion/react';
import { ShieldCheck, Heart, Sparkles, Award } from 'lucide-react';

import naturalClassicImg from '../assets/images/natural_classic_look_1782062623310.jpg';
import softHybridImg from '../assets/images/soft_hybrid_look_1782062639894.jpg';
import wispyFoxEyeImg from '../assets/images/wispy_fox_eye_1782062572506.jpg';
import fullVolumeGlamImg from '../assets/images/full_volume_glam_1782062590771.jpg';

export default function About() {
  const values = [
    {
      icon: <Award className="h-5 w-5 text-gold-500" />,
      title: 'Artisan Precision',
      desc: 'Custom length mapping unique to your natural eye structure and lash strength.'
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-gold-500" />,
      title: 'Flawless Hygiene',
      desc: 'Hospital-grade tool sterilization and medical-grade lash adhesive compounds.'
    },
    {
      icon: <Heart className="h-5 w-5 text-gold-500" />,
      title: 'Luxury Wellness',
      desc: 'Plush ergonomic beds, calming music, and essential oil diffusers for ultimate rest.'
    }
  ];

  return (
    <section id="about" className="py-24 bg-cream-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Aesthetic Image Gallery Cluster */}
          <div className="lg:col-span-5 relative">
            {/* Background elements */}
            <div className="absolute -top-6 -left-6 w-48 h-48 bg-blush-100 rounded-full blur-2xl opacity-60 pointer-events-none" />
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gold-200/40 rounded-full blur-3xl opacity-50 pointer-events-none" />

            <div className="relative z-10 border border-gold-300/30 p-4 rounded-2xl bg-white/60 backdrop-blur-sm shadow-sm">
              <div className="overflow-hidden rounded-xl aspect-[3/4] grid grid-cols-2 gap-2 bg-[#FAF6EE]">
                <div className="overflow-hidden rounded-lg shadow-sm border border-blush-100/10">
                  <img
                    src={naturalClassicImg}
                    alt="Natural Classic Look"
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-550"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="overflow-hidden rounded-lg shadow-sm border border-blush-100/10">
                  <img
                    src={softHybridImg}
                    alt="Soft Hybrid Look"
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-550"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="overflow-hidden rounded-lg shadow-sm border border-blush-100/10">
                  <img
                    src={wispyFoxEyeImg}
                    alt="Wispy Fox Eye Style"
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-550"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="overflow-hidden rounded-lg shadow-sm border border-blush-100/10">
                  <img
                    src={fullVolumeGlamImg}
                    alt="Full Volume Glam"
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-550"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Floating highlight block */}
              <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-xl shadow-lg border border-blush-100 max-w-[200px]">
                <Sparkles className="h-5 w-5 text-gold-400 mb-2" />
                <p className="font-serif italic text-sm text-charcoal-400">"An absolute sanctuary of modern beauty."</p>
                <p className="font-sans text-[10px] uppercase tracking-widest text-[#5C504D] mt-2">— Vogue SA</p>
              </div>
            </div>
          </div>

          {/* Narrative Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 text-gold-600 font-sans text-xs uppercase tracking-widest font-semibold">
                <span>The Sanctuary</span>
                <span className="w-8 h-[1px] bg-gold-300 inline-block" />
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-charcoal-400 leading-tight">
                About Luxe Lash Lounge
              </h2>
            </div>

            <div className="space-y-6 font-sans text-base text-charcoal-100 font-light leading-relaxed">
              <p>
                Welcome to <strong className="text-charcoal-300 font-medium">Luxe Lash Lounge</strong>, Cape Town's premier sanctuary for high-end, customizable eyelash extensions, lash lifts, and professional brow art. Founded on the principle of delicate enhancement, we aim to match your unique eye morphology to absolute visual perfection.
              </p>
              <p>
                Our philosophy prioritizes the health of your natural eyelashes above all. We implement advanced <strong className="text-charcoal-300 font-normal">Lash Mapping techniques</strong> to scientifically assess length and weight tolerance, ensuring sets that look voluminous yet feel as light as air. 
              </p>
              <p>
                Step into our micro-sanctuary and lay back inside our beautifully curated space, knowing that you are cared for by fully certified lash master technicians using the finest lightweight silk fibers and premium safe adhesive adhesives.
              </p>
            </div>

            {/* Core Pillars / Values list */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-blush-200">
              {values.map((v, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    {v.icon}
                    <h4 className="font-serif text-base font-semibold text-charcoal-400">{v.title}</h4>
                  </div>
                  <p className="font-sans text-xs text-charcoal-50 font-light leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
