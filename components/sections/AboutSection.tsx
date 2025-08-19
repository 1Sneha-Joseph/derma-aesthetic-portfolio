import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import AnimatedNumber from '../ui/AnimatedNumber';
import { UsersIcon, AcademicCapIcon, HeartIcon as HeartOutlineIcon } from '../icons/FeatureIcons'; 

interface AboutSectionProps {
  id:string;
}

const StatItem: React.FC<{ icon: React.ElementType; number: number; label: string; suffix?: string; delay?: string }> = ({ icon: Icon, number, label, suffix, delay = '0ms' }) => (
  <div className={`text-center p-4 opacity-0 animate-fade-in-up`} style={{ animationDelay: delay }}>
    <Icon className="w-12 h-12 text-brand-teal-medium dark:text-brand-teal-light mx-auto mb-3" />
    <div className="text-4xl font-bold text-brand-teal-dark dark:text-brand-teal-light">
      <AnimatedNumber target={number} duration={2000} />{suffix}
    </div>
    <p className="text-gray-600 dark:text-brand-dark-text-secondary font-lato">{label}</p>
  </div>
);


const AboutSection: React.FC<AboutSectionProps> = ({ id }) => {
  return (
    <SectionWrapper 
      id={id} 
      title="About Derma Aesthetic" 
      subtitle="Pioneering Excellence in Dermatological Care and Aesthetic Innovation"
      // bgClass is now defaulted by SectionWrapper to a subtle gradient
    >
      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div className="opacity-0 animate-slide-in-left">
          <img 
            src="https://picsum.photos/seed/aboutClinic/600/450" 
            alt="Derma Aesthetic Clinic Interior" 
            className="rounded-lg shadow-2xl object-cover w-full h-auto transform transition-transform duration-500 hover:scale-105" 
          />
        </div>
        <div className="font-lato text-gray-700 dark:text-brand-dark-text-primary opacity-0 animate-slide-in-right" style={{ animationDelay: '200ms' }}>
          <h3 className="text-2xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-4">Our Philosophy</h3>
          <p className="mb-4"> {/* Added mb-4 for spacing, removed prose */}
            At Derma Aesthetic, we believe that true beauty radiates from within. Our mission is to enhance your natural features and promote skin health through personalized, evidence-based treatments. We combine cutting-edge technology with a compassionate, patient-centric approach to deliver exceptional results.
          </p>
          <p className="mb-4">
            Founded on the principles of integrity, expertise, and innovation, our clinic provides a serene and luxurious environment where you can feel confident and cared for. We are dedicated to ongoing education and research, ensuring our patients receive the most advanced and effective treatments available.
          </p>
          <ul className="list-disc list-inside space-y-1 mt-4 text-brand-teal-dark dark:text-brand-teal-light">
            <li><span className="text-gray-700 dark:text-brand-dark-text-primary">Personalized Treatment Plans</span></li>
            <li><span className="text-gray-700 dark:text-brand-dark-text-primary">State-of-the-Art Technology</span></li>
            <li><span className="text-gray-700 dark:text-brand-dark-text-primary">Experienced & Caring Professionals</span></li>
            <li><span className="text-gray-700 dark:text-brand-dark-text-primary">Commitment to Natural Results</span></li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 py-10 bg-brand-teal-extralight/50 dark:bg-brand-dark-bg-light/50 rounded-xl shadow-lg">
        <StatItem icon={UsersIcon} number={5000} label="Satisfied Patients" suffix="+" delay="0ms" />
        <StatItem icon={AcademicCapIcon} number={15} label="Years of Combined Experience" suffix="+" delay="200ms"/>
        <StatItem icon={HeartOutlineIcon} number={98} label="Patient Satisfaction Rate" suffix="%" delay="400ms"/>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;