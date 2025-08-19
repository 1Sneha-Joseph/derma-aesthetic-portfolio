
import React from 'react';
import { LinkedInIcon, TwitterIcon, InstagramIcon } from '../icons/SocialIcons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-teal-extralight dark:bg-brand-dark-bg-light text-brand-teal-dark dark:text-brand-dark-text-secondary py-12 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-playfair font-bold text-brand-teal-dark dark:text-brand-teal-light mb-2">
              Derma<span className="text-brand-teal-medium dark:text-brand-teal-DEFAULT">Aesthetic</span>
            </h3>
            <p className="text-sm text-gray-600 dark:text-brand-dark-text-secondary">
              Leading dermatology and medical aesthetics. <br />
              Your journey to radiant beauty starts here.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-3 text-brand-teal-dark dark:text-brand-teal-light">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="hover:text-brand-teal-medium dark:hover:text-brand-teal-DEFAULT transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-teal-medium dark:hover:text-brand-teal-DEFAULT transition-colors">Services</a></li>
              <li><a href="#team" className="hover:text-brand-teal-medium dark:hover:text-brand-teal-DEFAULT transition-colors">Our Team</a></li>
              <li><a href="#contact" className="hover:text-brand-teal-medium dark:hover:text-brand-teal-DEFAULT transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-poppins font-semibold mb-3 text-brand-teal-dark dark:text-brand-teal-light">Connect With Us</h4>
            <div className="flex space-x-4">
              <a href="#" aria-label="LinkedIn" className="text-brand-teal-dark dark:text-brand-dark-text-secondary hover:text-brand-teal-medium dark:hover:text-brand-teal-light transition-colors"><LinkedInIcon size={24} /></a>
              <a href="#" aria-label="Twitter" className="text-brand-teal-dark dark:text-brand-dark-text-secondary hover:text-brand-teal-medium dark:hover:text-brand-teal-light transition-colors"><TwitterIcon size={24} /></a>
              <a href="#" aria-label="Instagram" className="text-brand-teal-dark dark:text-brand-dark-text-secondary hover:text-brand-teal-medium dark:hover:text-brand-teal-light transition-colors"><InstagramIcon size={24} /></a>
            </div>
            <p className="mt-4 text-sm text-gray-600 dark:text-brand-dark-text-secondary">123 Beauty Lane, Suite 100 <br />Aesthetic City, AC 12345</p>
            <p className="text-sm text-gray-600 dark:text-brand-dark-text-secondary">(123) 456-7890</p>
          </div>
        </div>
        <div className="border-t border-brand-teal-light dark:border-brand-dark-border pt-8 text-center text-sm text-gray-500 dark:text-brand-dark-text-secondary">
          &copy; {new Date().getFullYear()} Derma Aesthetic. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;