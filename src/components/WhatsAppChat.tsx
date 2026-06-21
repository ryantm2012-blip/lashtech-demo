import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Sparkles } from 'lucide-react';

export default function WhatsAppChat() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappLink = "https://wa.me/27713456789?text=Hi%20Luxe%20Lash%20Lounge,%20I%20am%20visiting%20your%20website%2520and%2520would%2520like%2520to%2520query%2520about%2520some%2520bookings!";

  return (
    <div className="fixed bottom-6 right-6 z-40">
      
      {/* Floating supportive info notification */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            className="absolute bottom-16 right-0 w-80 bg-white rounded-2xl shadow-2xl border border-blush-100 overflow-hidden"
          >
            {/* Header banner */}
            <div className="bg-charcoal-400 text-cream-50 p-4 relative flex items-center space-x-3">
              {/* Online indicator */}
              <div className="relative">
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-charcoal-400" />
                <div className="w-10 h-10 rounded-full bg-gold-400 flex items-center justify-center font-serif text-lg font-bold">
                  L
                </div>
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold tracking-wide">Luxe Lash Assistant</h4>
                <p className="font-sans text-[10px] text-cream-100/70">Typically replies within minutes</p>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-cream-100/60 hover:text-white p-1 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="p-4 bg-cream-50 space-y-3 max-h-48 overflow-y-auto">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-blush-50 shadow-sm max-w-[85%] text-xs font-sans text-charcoal-350 leading-relaxed font-light">
                Hi beautiful! 🌸 Welcome to Luxe Lash Lounge.
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-blush-50 shadow-sm max-w-[85%] text-xs font-sans text-charcoal-350 leading-relaxed font-light">
                Do you need helper advice on Classic, Hybrid, or Volume styles? Or would you like us to schedule a particular treatment slot?
              </div>
            </div>

            {/* CTA click-out */}
            <div className="p-4 bg-white border-t border-blush-50 flex items-center">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center bg-green-500 hover:bg-green-600 text-white font-sans text-xs uppercase font-bold tracking-widest py-3 rounded-xl transition-colors flex items-center justify-center space-x-2 cursor-pointer pointer-events-auto"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Start Chat</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main trigger button */}
      <motion.button
        animate={isOpen ? { scale: 0.95 } : { scale: [1, 1.05, 1] }}
        transition={isOpen ? {} : { repeat: Infinity, duration: 4, ease: 'easeInOut' }}
        onClick={() => setIsOpen(!isOpen)}
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-colors cursor-pointer pointer-events-auto relative"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="h-6 w-6 fill-white" />
        
        {/* Glow pulsing ring to guide attention */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full border-4 border-green-500/30 scale-125 animate-ping pointer-events-none" />
        )}
      </motion.button>

    </div>
  );
}
