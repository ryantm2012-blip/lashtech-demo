import { ServiceItem, LashStyle, Testimonial } from './types';

import wispyFoxEyeImg from './assets/images/wispy_fox_eye_1782062572506.jpg';
import fullVolumeGlamImg from './assets/images/full_volume_glam_1782062590771.jpg';
import megaVolumeDramaticImg from './assets/images/mega_volume_dramatic_1782062605016.jpg';
import naturalClassicImg from './assets/images/natural_classic_look_1782062623310.jpg';
import softHybridImg from './assets/images/soft_hybrid_look_1782062639894.jpg';
import precisionClassicSetImg from './assets/images/precision_classic_set_1782062696629.jpg';
import clientLashTransformationImg from './assets/images/client_lash_transformation_1782062656428.jpg';

export const SERVICES: ServiceItem[] = [
  // Lash Extensions
  {
    id: 'ext-classic',
    name: 'Classic Full Set',
    price: 350,
    duration: '90 mins',
    description: 'One single extension applied to one natural lash. Perfect for a subtle, natural mascara look.',
    category: 'extensions'
  },
  {
    id: 'ext-hybrid',
    name: 'Hybrid Full Set',
    price: 450,
    duration: '105 mins',
    description: 'A beautiful blend of classic and volume lashes. Offers texture, fullness, and soft definition.',
    category: 'extensions'
  },
  {
    id: 'ext-volume',
    name: 'Volume Glam Set',
    price: 550,
    duration: '120 mins',
    description: 'Handmade fans of 3-5 lightweight lash extensions. Delivers a gorgeous, dense, and fluffy look.',
    category: 'extensions'
  },
  {
    id: 'ext-mega',
    name: 'Mega Volume Set',
    price: 650,
    duration: '150 mins',
    description: 'Intense drama and ultimate density with 8-15 ultra-fine lashes per natural lash. Rich, dark styling.',
    category: 'extensions'
  },
  {
    id: 'ext-wispy',
    name: 'Wispy Lashes Set',
    price: 600,
    duration: '120 mins',
    description: 'Spikey, textured, and staggered lengths modeled after the trendy Kim K style.',
    category: 'extensions'
  },

  // Lash Infills
  {
    id: 'infill-classic',
    name: 'Classic Infills',
    price: 200,
    duration: '45 mins',
    description: 'Restore your set back to 100% fullness. Recommended every 2-3 weeks.',
    category: 'infills'
  },
  {
    id: 'infill-volume',
    name: 'Volume Infills',
    price: 300,
    duration: '60 mins',
    description: 'Refill and replace grown-out volume lash fans to maintain dynamic fluffiness.',
    category: 'infills'
  },

  // Lash Removal
  {
    id: 'removal-safe',
    name: 'Safe Lash Removal',
    price: 120,
    duration: '30 mins',
    description: 'Gentle, nourishing cream remover dissolves extension adhesive without hurting your natural lashes.',
    category: 'removal'
  },

  // Lash Lift & Tint
  {
    id: 'lift-only',
    name: 'Lash Lift',
    price: 300,
    duration: '45 mins',
    description: 'Curling your natural eyelashes from the root to make them appear longer and beautifully lifted.',
    category: 'lift'
  },
  {
    id: 'lift-tint',
    name: 'Lash Lift & Tint Combo',
    price: 380,
    duration: '60 mins',
    description: 'The ultimate natural enhancement. Roots are lifted, curled, and tinted a rich, deep black.',
    category: 'lift'
  },

  // Brows
  {
    id: 'brow-shape',
    name: 'Brow Shape & Sculpt',
    price: 80,
    duration: '20 mins',
    description: 'Professional brow mapping, waxing, and tweezing to define your absolute best face shape.',
    category: 'brows'
  },
  {
    id: 'brow-tint',
    name: 'Brow Tinting',
    price: 120,
    duration: '25 mins',
    description: 'Semi-permanent brow dye to deepen light hairs and create full, defined brows.',
    category: 'brows'
  },
  {
    id: 'brow-lamination',
    name: 'Brow Lamination',
    price: 250,
    duration: '45 mins',
    description: 'Fluffs and aligns brow hairs using a gentle lifting solution for a feathered, fuller, runway aesthetic.',
    category: 'brows'
  }
];

export const LASH_STYLES: LashStyle[] = [
  {
    id: 'style-classic',
    name: 'Natural Classic Look',
    description: 'Clean, elegant, and timeless. Each natural lash gets a single extension, mimicking the perfect coat of luxury mascara.',
    image: naturalClassicImg,
    features: ['1:1 Ratio', 'Soft Matte Finish', 'Enhances length and curve']
  },
  {
    id: 'style-hybrid',
    name: 'Soft Hybrid Look',
    description: 'An artful blend of individual classics and lightweight, fluffy volume fans. Perfect for texturized density and a wispy gaze.',
    image: softHybridImg,
    features: ['50% Classic, 50% Volume', 'Elegant texture', 'Fills natural gaps beautifully']
  },
  {
    id: 'style-volume',
    name: 'Full Volume Glam',
    description: 'Luxe and voluminous. Multiple ultra-fine lash extensions form a fan shape on each natural lash for dramatic, dense depth.',
    image: fullVolumeGlamImg,
    features: ['3D-5D Handmade Fans', 'Deep black color density', 'Ultra-lightweight luxury fibers']
  },
  {
    id: 'style-mega',
    name: 'Mega Volume Dramatic',
    description: 'The ultimate statement. Unrivalorously thick and densely packed lash line using fine, cloud-like fans for captivating dark drama.',
    image: megaVolumeDramaticImg,
    features: ['8D-15D Fans', 'Rich velvet darkness', 'Maximized dramatic intensity']
  },
  {
    id: 'style-wispy',
    name: 'Wispy Fox Eye Style',
    description: 'Seductive elongating layout. Customized spikes that flare out slightly at the outer corners to lift and snatch the eye structure.',
    image: wispyFoxEyeImg,
    features: ['Dynamic length maps', 'Elongated cat-eye silhouette', 'Aesthetic Instagram-ready texture']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    rating: 5,
    text: 'My lashes last so long and always look amazing! I constantly get compliments on how natural yet full my hybrid set looks. The luxury room and calming music are a whole dream!',
    author: 'Jessica M.',
    date: '2 weeks ago',
    service: 'Hybrid Full Set'
  },
  {
    id: 'rev-2',
    rating: 5,
    text: 'Such a relaxing experience and perfect results every time. I fall asleep on the lash bed and wake up feeling gorgeous. The hygiene and meticulous care here is outstanding.',
    author: 'Amanda L.',
    date: '1 week ago',
    service: 'Volume Glam Set'
  },
  {
    id: 'rev-3',
    rating: 5,
    text: 'I’ve never felt more confident. Going for brow lamination and a lash lift here completely transformed my face framing. Essential self-care!',
    author: 'Sarah K.',
    date: '3 days ago',
    service: 'Lash Lift & Brow combo'
  }
];

export const GALLERY_IMAGES = [
  {
    id: 'gal-1',
    url: precisionClassicSetImg,
    title: 'Precision Classic Set',
    category: 'Lash Extensions'
  },
  {
    id: 'gal-2',
    url: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&q=80&w=800',
    title: 'Full Volume Glam Glamour',
    category: 'Lash Extensions'
  },
  {
    id: 'gal-3',
    url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800',
    title: 'Brow Sculpt & Lamination',
    category: 'Brows & Eyes'
  },
  {
    id: 'gal-4',
    url: 'https://images.unsplash.com/photo-1515688594390-b649af70d282?auto=format&fit=crop&q=80&w=800',
    title: 'Lash Lift & Deep Tint',
    category: 'Studio Experience'
  },
  {
    id: 'gal-5',
    url: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800',
    title: 'Professional Lash Mapping',
    category: 'Process'
  },
  {
    id: 'gal-6',
    url: clientLashTransformationImg,
    title: 'Gorgeous Client Showcase',
    category: 'Client Selfies'
  }
];
