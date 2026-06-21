import { MapPin, Phone, MessageSquare, Instagram, Mail, Navigation, Sparkles } from 'lucide-react';

export default function Contact() {
  const contacts = [
    {
      icon: <MapPin className="h-5 w-5 text-gold-500" />,
      label: 'Visit Our Lounge',
      value: '45 Beauty Avenue, Cape Town, 8001',
      link: 'https://maps.google.com/?q=45+Beauty+Avenue+Cape+Town',
      actionText: 'Directions'
    },
    {
      icon: <Phone className="h-5 w-5 text-gold-500" />,
      label: 'Call Reservations',
      value: '+27 71 345 6789',
      link: 'tel:+27713456789',
      actionText: 'Call Now'
    },
    {
      icon: <MessageSquare className="h-5 w-5 text-gold-500" />,
      label: 'WhatsApp Inquiry',
      value: '+27 71 345 6789',
      link: 'https://wa.me/27713456789?text=Hi%20Luxe%20Lash%20Lounge,%20I%20would%20like%20to%20inquire%20about%20booking%20eyelash%20extensions!',
      actionText: 'Chat Now'
    },
    {
      icon: <Instagram className="h-5 w-5 text-gold-500" />,
      label: 'Instagram Feed',
      value: '@LuxeLashLoungeCT',
      link: 'https://instagram.com/LuxeLashLoungeCT',
      actionText: 'Follow Us'
    },
    {
      icon: <Mail className="h-5 w-5 text-gold-500" />,
      label: 'Direct Email Support',
      value: 'bookings@luxelashlounge.co.za',
      link: 'mailto:bookings@luxelashlounge.co.za',
      actionText: 'Send Email'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-cream-50 relative overflow-hidden">
      <div className="absolute top-24 -right-20 w-96 h-96 bg-blush-100 rounded-full blur-3xl opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
          <span className="font-sans text-xs uppercase tracking-widest text-[#AA8B56] font-semibold bg-gold-100/40 px-3 py-1 rounded-full">
            Inquire & Visit
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-charcoal-400">
            Get in Touch With Us
          </h2>
          <p className="font-sans text-xs text-charcoal-50 font-light">
            We are nestled in the hearts of gorgeous Cape Town. Click any contact path below to instantly start your luxurious lash journey.
          </p>
        </div>

        {/* Content layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Action cards column */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-center">
            {contacts.map((contact, idx) => (
              <a
                key={idx}
                href={contact.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-5 bg-white border border-blush-100 rounded-2xl hover:border-gold-300 hover:shadow-md transition-all duration-300 outline-none pointer-events-auto cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF6EE] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    {contact.icon}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-600 tracking-wider block">
                      {contact.label}
                    </span>
                    <span className="text-xs sm:text-sm text-charcoal-400 font-light group-hover:text-gold-700 transition-colors duration-300 break-all">
                      {contact.value}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-1 font-sans text-[10px] uppercase font-bold text-charcoal-200 group-hover:text-[#AA8B56] transition-colors duration-300 tracking-wider">
                  <span>{contact.actionText}</span>
                  <Navigation className="h-3 w-3 rotate-45" />
                </div>
              </a>
            ))}
          </div>

          {/* Map & hours column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            {/* Elegant Mock Leaflet/Google Map display */}
            <div className="relative bg-white border border-blush-101 p-4 rounded-3xl shadow-sm flex flex-col h-full min-h-[350px] overflow-hidden">
              <div className="absolute inset-0 z-0 bg-[#F4F3F0] overflow-hidden flex items-center justify-center">
                {/* Visual aesthetic representation of map streets */}
                <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#C5A265_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="absolute -left-10 w-96 h-[1.5px] bg-white rotate-12" />
                <div className="absolute top-20 w-full h-[1.5px] bg-white -rotate-6" />
                <div className="absolute bottom-1/3 w-full h-[1.5px] bg-white rotate-45" />
                <div className="absolute right-10 w-48 h-48 rounded-full border-[8px] border-white/40" />

                {/* Map Pins */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="relative">
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-4 h-4 bg-gold-400/40 rounded-full blur-[2px] animate-ping" />
                    <div className="w-10 h-10 rounded-full bg-charcoal-400 border-2 border-gold-300 flex items-center justify-center text-gold-400 z-10 shadow-lg relative">
                      <Sparkles className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="mt-3 bg-white px-4 py-2.5 rounded-lg shadow-xl border border-blush-100 text-center max-w-[200px]">
                    <span className="font-serif text-xs font-bold text-charcoal-400">Luxe Lash Lounge</span>
                    <p className="font-sans text-[9px] text-[#5C504D] mt-0.5">45 Beauty Ave, Cape Town</p>
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-sm px-2 py-1 rounded text-[8px] font-mono text-charcoal-50 opacity-60">
                  © OpenStreetMap / Google Maps data terms
                </div>
              </div>

              {/* Float interaction marker */}
              <div className="absolute top-6 left-6 z-10 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-md border border-blush-100 max-w-sm">
                <p className="font-serif text-sm font-semibold text-charcoal-400">Located in Sea Point area</p>
                <p className="font-sans text-[11px] text-[#5C504D] font-light mt-1">
                  Walking distance from beautiful beachside coffee shops. Free secure client parking available behind the salon.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
