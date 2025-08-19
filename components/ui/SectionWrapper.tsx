import React, { useRef, useEffect, useState } from 'react';

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  /**
   * Optional prop to override the default layered background.
   * If not provided, defaults to 'bg-layered-default-light dark:bg-layered-default-dark'.
   * Base bg-brand-white dark:bg-brand-dark-bg is applied before this.
   */
  bgUtilityClass?: string;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ 
  id, 
  children, 
  className = '', 
  title, 
  subtitle, 
  bgUtilityClass = 'bg-layered-default-light dark:bg-layered-default-dark'
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 } // Start animation when 10% of the section is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        // eslint-disable-next-line react-hooks/exhaustive-deps
        observer.unobserve(sectionRef.current);
      }
    };
  }, [id]);

  // Apply animation class if section is visible
  const animationClass = isVisible ? 'animate-fade-in-up' : 'opacity-0';
  
  // Base background color + layered patterns and gradient from Tailwind utilities
  const combinedBgClass = `bg-brand-white dark:bg-brand-dark-bg ${bgUtilityClass}`;

  return (
    // The `id` attribute here is crucial for in-page navigation from Navbar links
    <section 
      id={id} 
      ref={sectionRef} 
      className={`py-16 md:py-24 ${combinedBgClass} ${className} ${animationClass} transition-colors duration-300`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-brand-teal-dark dark:text-brand-teal-light mb-3">
              {title}
            </h2>
            {subtitle && (
              <p className="text-lg text-gray-600 dark:text-brand-dark-text-secondary max-w-2xl mx-auto font-lato">
                {subtitle}
              </p>
            )}
            <div className="mt-4 h-1 w-20 bg-gradient-to-r from-brand-teal-medium to-brand-teal-light mx-auto rounded-full"></div>
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
