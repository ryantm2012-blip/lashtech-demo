import { Sparkles, Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';

interface FooterProps {
  onNavClick: (id: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const servicesLinks = [
    { name: 'Bespoke Lash Extensions', id: 'services' },
    { name: 'Lash Infills & Care', id: 'services' },
    { name: 'Safe Extension Removals', id: 'services' },
    { name: 'Lash lift & tinting', id: 'services' },
    { name: 'Brow Sculpt & Lamination', id: 'services' },
  ];

  return (
    <footer className="bg-charcoal-400 text-cream-100 pt-20 pb-10 border-t border-charcoal-350 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Column 1: Salon Brand */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-gold-400" />
              <span className="font-serif text-2xl font-bold tracking-widest text-[#FAF6EE]">
                LUXE LASH <span className="text-gold-400 font-light">LOUNGE</span>
              </span>
            </div>
            
            <p className="font-sans text-xs text-cream-100/70 font-light leading-relaxed">
              Cape Town's elite eyelash and brow sanctuary. We specialize in custom lash mapping formulas, clinical hygiene aesthetics, and featherweight comfort enhancements designed to amplify your glow.
            </p>

            <div className="flex space-x-3 pt-2">
              <a
                href="https://instagram.com/LuxeLashLoungeCT"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold-500 text-cream-100/90 hover:text-[#FAF0EE] flex items-center justify-center transition-all duration-300"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://facebook.com/LuxeLashLounge"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold-500 text-cream-100/90 hover:text-[#FAF0EE] flex items-center justify-center transition-all duration-300"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-serif text-lg font-semibold text-gold-400">Quick Links</h4>
            <ul className="space-y-2.5">
              {['Home', 'About', 'Services', 'Styles', 'Pricing', 'Gallery', 'Reviews', 'Contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavClick(item.toLowerCase() === 'lash styles' ? 'styles' : item.toLowerCase())}
                    className="font-sans text-xs text-cream-100/70 hover:text-gold-400 transition-colors pointer-events-auto cursor-pointer flex items-center space-x-1"
                  >
                    <span>{item}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services Summary */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="font-serif text-lg font-semibold text-gold-400">Treatments</h4>
            <ul className="space-y-2.5">
              {servicesLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => onNavClick('services')}
                    className="text-left font-sans text-xs text-cream-100/70 hover:text-gold-400 transition-colors pointer-events-auto cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Hours & Contacts */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Business Hours */}
            <div className="space-y-3">
              <h4 className="font-serif text-lg font-semibold text-gold-400 flex items-center space-x-2">
                <Clock className="h-4 w-4 text-gold-500" />
                <span>Our Hours</span>
              </h4>
              <ul className="space-y-1.5 font-sans text-xs text-cream-100/70 font-light">
                <li className="flex justify-between">
                  <span>Mon – Fri:</span>
                  <span className="font-medium text-white">09:00 – 18:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday:</span>
                  <span className="font-medium text-white">09:00 – 15:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="text-rose-300 font-semibold uppercase">Closed</span>
                </li>
              </ul>
            </div>

            {/* Micro contacts info */}
            <ul className="space-y-2 pt-2 border-t border-white/5 font-sans text-xs text-cream-100/70 font-light">
              <li className="flex items-center space-x-2.5">
                <Phone className="h-3.5 w-3.5 text-gold-500" />
                <span>+27 71 345 6789</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-3.5 w-3.5 text-gold-500" />
                <span className="break-all">bookings@luxelashlounge.co.za</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-3.5 w-3.5 text-gold-500 shrink-0 mt-0.5" />
                <span>45 Beauty Ave, Sea Point, Cape Town</span>
              </li>
            </ul>

          </div>

        </div>

        {/* Sub-footer copyrights */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between text-xs text-cream-100/40 font-light space-y-4 md:space-y-0 text-center">
          <p>© {currentYear} Luxe Lash Lounge. All rights reserved. Code designed for premium beauty brands.</p>
          <div className="flex space-x-4">
            <span className="hover:text-gold-400 transition-colors cursor-pointer">Privacy Principles</span>
            <span>•</span>
            <span className="hover:text-gold-400 transition-colors cursor-pointer">Treatments Disclaimer</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
