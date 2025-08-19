import React from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { PhoneIcon, MailIcon, LocationMarkerIcon } from '../icons/InterfaceIcons';

interface ContactSectionProps {
  id: string;
}

const contactBgUtility = 'bg-layered-accent-light dark:bg-layered-accent-dark';

const ContactSection: React.FC<ContactSectionProps> = ({ id }) => {

  return (
    <SectionWrapper 
      id={id} 
      title="Get In Touch" 
      subtitle="We're here to answer your questions and help you start your journey to radiant beauty."
      bgUtilityClass={contactBgUtility}
    >
      <div className="flex justify-center">
        <div className="space-y-8 opacity-0 animate-slide-in-left max-w-lg w-full">
          <div>
            <h3 className="text-2xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-4">Contact Information</h3>
            <div className="space-y-4 font-lato text-gray-700 dark:text-brand-dark-text-primary">
              <p className="flex items-start">
                <LocationMarkerIcon className="w-6 h-6 text-brand-teal-medium dark:text-brand-teal-light mr-3 mt-0.5 flex-shrink-0" />
                <span>123 Beauty Lane, Suite 100<br />Aesthetic City, AC 12345</span>
              </p>
              <p className="flex items-center">
                <PhoneIcon className="w-5 h-5 text-brand-teal-medium dark:text-brand-teal-light mr-3" />
                <a href="tel:+11234567890" className="hover:text-brand-teal-dark dark:hover:text-brand-teal-DEFAULT">(123) 456-7890</a>
              </p>
              <p className="flex items-center">
                <MailIcon className="w-5 h-5 text-brand-teal-medium dark:text-brand-teal-light mr-3" />
                <a href="mailto:info@dermaaesthetic.com" className="hover:text-brand-teal-dark dark:hover:text-brand-teal-DEFAULT">info@dermaaesthetic.com</a>
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-3">Clinic Hours</h3>
            <ul className="space-y-1 font-lato text-gray-700 dark:text-brand-dark-text-primary">
              <li>Monday - Friday: 9:00 AM - 6:00 PM</li>
              <li>Saturday: 10:00 AM - 4:00 PM</li>
              <li>Sunday: Closed</li>
            </ul>
          </div>
          <div className="h-64 md:h-80 rounded-lg overflow-hidden shadow-xl">
            <img 
              src="https://picsum.photos/seed/mapPlaceholder/800/600?grayscale&blur=2" 
              alt="Clinic Location Map Placeholder" 
              className="w-full h-full object-cover dark:opacity-75" 
            />
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default ContactSection;