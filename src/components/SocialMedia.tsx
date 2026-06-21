import { Instagram, MessageCircle, Calendar, Heart } from 'lucide-react';

import wispyFoxEyeImg from '../assets/images/wispy_fox_eye_1782062572506.jpg';
import fullVolumeGlamImg from '../assets/images/full_volume_glam_1782062590771.jpg';
import naturalClassicImg from '../assets/images/natural_classic_look_1782062623310.jpg';
import softHybridImg from '../assets/images/soft_hybrid_look_1782062639894.jpg';

interface SocialMediaProps {
  onBookNow: () => void;
}

export default function SocialMedia({ onBookNow }: SocialMediaProps) {
  // Curated list of beauty transform photo previews using our verified high-detail lash work
  const feeds = [
    { id: 1, url: naturalClassicImg, likes: '124' },
    { id: 2, url: softHybridImg, likes: '348' },
    { id: 3, url: wispyFoxEyeImg, likes: '290' },
    { id: 4, url: fullVolumeGlamImg, likes: '412' }
  ];

  return (
    <section className="py-20 bg-cream-100/40 border-t border-blush-101 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <div className="flex items-center justify-center space-x-1.5 text-gold-600 font-sans text-xs uppercase tracking-widest font-semibold">
            <Instagram className="h-4 w-4 text-gold-500" />
            <span>@LuxeLashLoungeCT</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-light text-charcoal-400">
            Join Our Virtual Lash Lounge
          </h2>
          <p className="font-sans text-xs text-charcoal-50 font-light">
            Stay inspired! We post daily lash mappings, before/after reels, and dynamic skincare tips. Follow our feed.
          </p>
        </div>

        {/* Instashot Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {feeds.map((feed) => (
            <a
              key={feed.id}
              href="https://instagram.com/LuxeLashLoungeCT"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square rounded-2xl overflow-hidden group border border-blush-100 pointer-events-auto cursor-pointer"
            >
              <img
                src={feed.url}
                alt="Instagram transform preview"
                className="w-full h-full object-cover transform group-hover:scale-108 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              {/* Instagram Hover details */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-cream-50 z-10">
                <div className="flex items-center space-x-2 text-xs font-semibold">
                  <Heart className="h-4 w-4 fill-rose-400 text-rose-400" />
                  <span>{feed.likes} Likes</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA Button Block */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 max-w-3xl mx-auto">
          
          <a
            href="https://instagram.com/LuxeLashLoungeCT"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-white hover:bg-blush-101 text-charcoal-300 border border-blush-200 text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm pointer-events-auto cursor-pointer"
          >
            <Instagram className="h-4 w-4 text-gold-500" />
            <span>Follow on Instagram</span>
          </a>

          <a
            href="https://wa.me/27713456789?text=Hi%20there!"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm pointer-events-auto cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 fill-white" />
            <span>Chat on WhatsApp</span>
          </a>

          <button
            onClick={onBookNow}
            className="w-full sm:w-auto bg-charcoal-300 hover:bg-gold-500 text-cream-50 text-xs font-semibold uppercase tracking-widest px-8 py-4 rounded-full shadow-md transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
          >
            <Calendar className="h-4 w-4 text-gold-400" />
            <span>Book Appointment</span>
          </button>

        </div>

      </div>
    </section>
  );
}
