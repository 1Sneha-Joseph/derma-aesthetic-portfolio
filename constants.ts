
import { NavItem, Service, TeamMember, Product, Testimonial, ProfessionalCategory } from './types';
import { SparklesIcon, UserGroupIcon, BeakerIcon, ChatBubbleBottomCenterTextIcon, ShoppingBagIcon, MapPinIcon, HeartIcon } from './components/icons/FeatureIcons'; // Assuming these are created

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'team', label: 'Our Team', href: '#team' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'testimonials', label: 'Testimonials', href: '#testimonials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'skin-rejuvenation',
    title: 'Skin Rejuvenation',
    shortDescription: 'Revitalize your skin for a youthful, radiant glow with advanced treatments.',
    icon: SparklesIcon,
    longDescription: 'Our skin rejuvenation treatments target signs of aging, sun damage, and skin imperfections. We use state-of-the-art technology to stimulate collagen production, improve skin texture, and restore a vibrant complexion.',
    image: 'https://picsum.photos/seed/skinA/600/400',
    details: {
      procedure: 'Includes options like chemical peels, microdermabrasion, and laser resurfacing.',
      duration: '30-90 minutes per session',
      recovery: 'Minimal to moderate, depending on treatment intensity.',
      benefits: ['Reduced fine lines and wrinkles', 'Improved skin tone and texture', 'Minimized pores', 'Enhanced radiance'],
    },
    beforeAfter: [
      { before: 'https://picsum.photos/seed/ba1before/300/200', after: 'https://picsum.photos/seed/ba1after/300/200' },
    ],
  },
  {
    id: 'laser-hair-removal',
    title: 'Laser Hair Removal',
    shortDescription: 'Achieve smooth, hair-free skin with our safe and effective laser solutions.',
    icon: HeartIcon, // Placeholder, ideally a more specific icon
    longDescription: 'Say goodbye to unwanted hair with our advanced laser hair removal services. Suitable for various skin types, our treatments offer long-lasting results, targeting hair follicles precisely for permanent hair reduction.',
    image: 'https://picsum.photos/seed/laserA/600/400',
    details: {
      procedure: 'Utilizes targeted laser beams to destroy hair follicles.',
      duration: '15-60 minutes per session, varies by area',
      recovery: 'Minimal, some redness may occur.',
      benefits: ['Permanent hair reduction', 'Smooth skin', 'No more shaving or waxing', 'Safe for most skin types'],
    },
     beforeAfter: [
      { before: 'https://picsum.photos/seed/ba2before/300/200', after: 'https://picsum.photos/seed/ba2after/300/200' },
    ],
  },
  {
    id: 'anti-aging-therapies',
    title: 'Anti-Aging Therapies',
    shortDescription: 'Turn back the clock with personalized anti-aging treatments for a natural look.',
    icon: UserGroupIcon, // Placeholder
    longDescription: 'Combat the signs of aging with our comprehensive anti-aging therapies. From injectables like Botox and fillers to advanced skin tightening procedures, we tailor treatments to your unique needs, aiming for subtle, natural-looking enhancements.',
    image: 'https://picsum.photos/seed/antiageA/600/400',
    details: {
      procedure: 'Botox, dermal fillers, thread lifts, Ultherapy, etc.',
      duration: '30-60 minutes per session',
      recovery: 'Varies; minimal for injectables, longer for some tightening procedures.',
      benefits: ['Smoothed wrinkles and fine lines', 'Restored facial volume', 'Lifted and tightened skin', 'Youthful appearance'],
    },
  },
];

export const TEAM_MEMBERS_DATA: TeamMember[] = [
  {
    id: 'dr-elara-vance',
    name: 'Dr. Elara Vance',
    title: 'Lead Dermatologist',
    specialization: 'Cosmetic Dermatology & Laser Surgery',
    category: ProfessionalCategory.DOCTORS,
    imageUrl: 'https://picsum.photos/seed/doc1/400/400',
    bio: 'Dr. Vance is a board-certified dermatologist with over 15 years of experience, specializing in advanced cosmetic procedures and laser treatments. She is passionate about helping patients achieve their aesthetic goals with natural-looking results.',
    socialLinks: [{ platform: 'linkedin', url: '#' }],
  },
  {
    id: 'dr-kenji-tanaka',
    name: 'Dr. Kenji Tanaka',
    title: 'Aesthetic Physician',
    specialization: 'Injectables & Skin Health',
    category: ProfessionalCategory.DOCTORS,
    imageUrl: 'https://picsum.photos/seed/doc2/400/400',
    bio: 'Dr. Tanaka is renowned for his meticulous approach to injectables and his deep understanding of skin biology. He focuses on holistic skin health and personalized treatment plans.',
    socialLinks: [{ platform: 'twitter', url: '#' }],
  },
  {
    id: 'chloe-miller',
    name: 'Chloe Miller',
    title: 'Senior Medical Aesthetician',
    specialization: 'Advanced Skincare & Therapies',
    category: ProfessionalCategory.THERAPISTS,
    imageUrl: 'https://picsum.photos/seed/therapist1/400/400',
    bio: 'Chloe has a decade of experience in medical aesthetics, offering a range of advanced skincare treatments. She is dedicated to patient education and achieving optimal skin health.',
  },
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: 'revitalizing-serum',
    name: 'Revitalizing Radiance Serum',
    tagline: 'Unlock your skin\'s natural luminosity.',
    imageUrl: 'https://picsum.photos/seed/prod1/400/500',
    description: 'A potent blend of antioxidants and hyaluronic acid that deeply hydrates, brightens, and protects against environmental stressors. Suitable for all skin types.',
    uses: ['Daily hydration', 'Anti-aging', 'Brightening dull skin'],
    ingredients: ['Hyaluronic Acid', 'Vitamin C', 'Ferulic Acid', 'Green Tea Extract'],
    applicationTips: 'Apply 2-3 drops to cleansed skin morning and night before moisturizing.',
    price: '$75',
  },
  {
    id: 'hydra-boost-moisturizer',
    name: 'HydraBoost Daily Moisturizer',
    tagline: 'Quench your skin\'s thirst.',
    imageUrl: 'https://picsum.photos/seed/prod2/400/500',
    description: 'A lightweight yet deeply nourishing moisturizer packed with ceramides and peptides to fortify the skin barrier and lock in moisture for all-day hydration.',
    uses: ['Daily moisturizing', 'Barrier repair', 'Soothing dry skin'],
    ingredients: ['Ceramides', 'Peptides', 'Squalane', 'Glycerin'],
    applicationTips: 'Apply a dime-sized amount to face and neck after serum.',
    price: '$60',
  },
  {
    id: 'gentle-glow-cleanser',
    name: 'Gentle Glow Cleanser',
    tagline: 'Pure. Gentle. Effective.',
    imageUrl: 'https://picsum.photos/seed/prod3/400/500',
    description: 'A pH-balanced, sulfate-free cleanser that effectively removes impurities, makeup, and excess oil without stripping the skin. Leaves skin feeling soft, clean, and refreshed.',
    uses: ['Daily cleansing', 'Makeup removal', 'Sensitive skin'],
    ingredients: ['Aloe Vera', 'Chamomile Extract', 'Glycerin', 'Mild Surfactants'],
    applicationTips: 'Massage a small amount onto damp skin, then rinse thoroughly. Use AM and PM.',
    price: '$40',
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    quote: "Derma Aesthetic has completely transformed my skin and my confidence. The team is incredibly knowledgeable and caring. I wouldn't trust anyone else!",
    author: 'Sarah L.',
    role: 'Patient',
    rating: 5,
    image: 'https://picsum.photos/seed/client1/100/100',
  },
  {
    id: 't2',
    quote: "As a fellow medical professional, I am thoroughly impressed by the standards of care and the advanced techniques used at Derma Aesthetic. Highly recommended.",
    author: 'Dr. James P.',
    role: 'Medical Professional',
    rating: 5,
  },
  {
    id: 't3',
    quote: "The results from my treatment were beyond my expectations. The staff made me feel comfortable throughout the entire process. A truly premium experience.",
    author: 'Michael B.',
    role: 'Patient',
    rating: 5,
    image: 'https://picsum.photos/seed/client2/100/100',
  },
  {
    id: 't4',
    quote: "I've been a client for years and the consistency in quality and service is remarkable. My skin has never looked better. Thank you, Derma Aesthetic!",
    author: 'Olivia C.',
    role: 'Long-term Client',
    rating: 5,
  },
];

export const BRAND_COLORS = {
  base: '#FFFFFF',
  accentDark: '#007C91',
  accentMedium: '#00A693',
  accentLight: '#A8E6E6',
  textPrimary: '#1a202c', // Dark gray for text
  textSecondary: '#4a5568', // Medium gray for secondary text
};
