import React, { useState, useEffect } from 'react';
import Button from '../ui/Button';
import { ChevronDownIcon } from '../icons/InterfaceIcons';

interface HomeSectionProps {
  id: string;
}

const heroImages = [
  'https://picsum.photos/seed/heroBg1/1920/1080?blur=1', // Abstract soft texture
  'https://picsum.photos/seed/heroBg2/1920/1080?blur=1', // Serene clinic or nature detail
  'https://picsum.photos/seed/heroBg3/1920/1080?blur=1'  // Another calm, aesthetic shot
];

const HomeSection: React.FC<HomeSectionProps> = ({ id }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 7000); // Change image every 7 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id={id} 
      className="min-h-screen flex flex-col items-center justify-center relative text-center px-4 pt-20 pb-10
                 overflow-hidden transition-colors duration-300" // Removed direct background gradient
    >
      {/* Background Image Carousel */}
      <div className="absolute inset-0 w-full h-full">
        {heroImages.map((src, index) => (
          <img
            key={src}
            src={src}
            alt={`Hero background ${index + 1}`}
            className={`hero-bg-image ${index === currentImageIndex ? 'opacity-70 dark:opacity-50' : 'opacity-0'}`}
            style={{ animationName: index === currentImageIndex ? 'kenBurns' : 'none' }} // Apply Ken Burns only to active
          />
        ))}
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-teal-extralight/30 via-brand-white/10 to-brand-teal-light/20 dark:from-brand-dark-bg-light/60 dark:via-brand-dark-bg/50 dark:to-brand-dark-bg-light/40"></div>
      </div>
      
      {/* Subtle decorative shapes (optional, keep if they don't clash with images) */}
      <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-brand-teal-light/20 dark:bg-brand-teal-medium/10 rounded-full filter blur-xl opacity-30 dark:opacity-20 animate-pulse-soft animation-delay-200"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-brand-teal-medium/10 dark:bg-brand-teal-dark/10 rounded-full filter blur-2xl opacity-20 dark:opacity-10 animate-pulse-soft animation-delay-400"></div>
      
      <div className="relative z-10">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-playfair font-bold mb-6">
          <span className="block opacity-0 animate-slide-in-left animation-delay-200">
            <span className="text-gradient bg-gradient-to-r from-brand-teal-dark to-brand-teal-medium dark:from-brand-teal-light dark:to-brand-teal-DEFAULT">
              Radiant Beauty,
            </span>
          </span>
          <span className="block text-brand-teal-dark dark:text-brand-teal-light opacity-0 animate-slide-in-right animation-delay-400">
            Expertly Crafted.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-700 dark:text-brand-dark-text-secondary font-lato max-w-xl mx-auto mb-10 opacity-0 animate-fade-in-up animation-delay-600">
          Experience the art of aesthetic medicine at Derma Aesthetic, where science meets sophistication to unveil your natural glow.
        </p>
        <div className="opacity-0 animate-fade-in-up animation-delay-[800ms]">
          <Button 
            href="#services" 
            size="lg" 
            className="animate-pulse-soft"
            aria-label="Explore Our Services"
          >
            Explore Our Services
          </Button>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About section" className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-brand-teal-medium dark:text-brand-teal-light animate-bounce-gentle">
        <ChevronDownIcon size={36} />
      </a>
    </section>
  );
};

export default HomeSection;