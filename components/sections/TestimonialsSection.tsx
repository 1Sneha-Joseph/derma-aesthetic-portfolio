import React, { useState, useEffect, useCallback } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { Testimonial } from '../../types';
import { TESTIMONIALS_DATA } from '../../constants';
import { StarIcon as StarSolid } from '../icons/FeatureIcons'; 
import { StarIcon as StarOutline } from '../icons/InterfaceIcons'; 
import { ChevronLeftIcon, ChevronRightIcon } from '../icons/InterfaceIcons';


interface TestimonialItemProps {
  testimonial: Testimonial;
  isActive: boolean;
}

const TestimonialItem: React.FC<TestimonialItemProps> = ({ testimonial, isActive }) => {
  const renderStars = () => {
    if (!testimonial.rating) return null;
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= testimonial.rating ? 
        <StarSolid key={i} className="w-5 h-5 text-yellow-400" /> : // Solid star remains yellow
        <StarOutline key={i} className="w-5 h-5 text-yellow-400" /> // Outline star remains yellow
      );
    }
    return <div className="flex mb-2 justify-center">{stars}</div>;
  };

  return (
    <div 
      className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center text-center p-8 transition-opacity duration-1000 ease-in-out
                  ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
    >
      {testimonial.image && (
        <img src={testimonial.image} alt={testimonial.author} className="w-24 h-24 rounded-full mb-4 shadow-lg border-2 border-brand-teal-light dark:border-brand-teal-dark"/>
      )}
      {renderStars()}
      <blockquote className="text-lg md:text-xl font-lato italic text-gray-700 dark:text-brand-dark-text-primary mb-4 max-w-2xl">
        "{testimonial.quote}"
      </blockquote>
      <footer className="font-playfair text-md font-semibold text-brand-teal-dark dark:text-brand-teal-light">
        {testimonial.author} <span className="text-gray-500 dark:text-brand-dark-text-secondary font-lato text-sm font-normal">- {testimonial.role}</span>
      </footer>
    </div>
  );
};

interface TestimonialsSectionProps {
  id: string;
}

const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ id }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS_DATA.length);
  }, []);

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 7000); 
    return () => clearInterval(timer);
  }, [nextTestimonial]);

  return (
    <SectionWrapper 
      id={id} 
      title="Words of Trust" 
      subtitle="Hear from our valued patients and esteemed colleagues."
      // bgClass is now defaulted by SectionWrapper
    >
      <div className="relative bg-brand-teal-extralight/40 dark:bg-brand-dark-bg-light/40 rounded-xl shadow-xl w-full max-w-4xl mx-auto h-[450px] md:h-[400px] overflow-hidden">
        {TESTIMONIALS_DATA.map((testimonial, index) => (
          <TestimonialItem 
            key={testimonial.id} 
            testimonial={testimonial} 
            isActive={index === currentIndex} 
          />
        ))}
        <button 
            onClick={prevTestimonial}
            aria-label="Previous testimonial"
            className="absolute top-1/2 left-2 md:left-4 -translate-y-1/2 bg-white/70 dark:bg-brand-dark-bg/70 hover:bg-white dark:hover:bg-brand-dark-bg text-brand-teal-dark dark:text-brand-teal-light p-2 rounded-full shadow-md hover:shadow-lg transition-all z-20"
        >
            <ChevronLeftIcon size={24} />
        </button>
        <button 
            onClick={nextTestimonial}
            aria-label="Next testimonial"
            className="absolute top-1/2 right-2 md:right-4 -translate-y-1/2 bg-white/70 dark:bg-brand-dark-bg/70 hover:bg-white dark:hover:bg-brand-dark-bg text-brand-teal-dark dark:text-brand-teal-light p-2 rounded-full shadow-md hover:shadow-lg transition-all z-20"
        >
            <ChevronRightIcon size={24} />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
            {TESTIMONIALS_DATA.map((_, index) => (
                <button 
                    key={index} 
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${currentIndex === index ? 'bg-brand-teal-medium dark:bg-brand-teal-light scale-125' : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'}`}
                />
            ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default TestimonialsSection;