
import React, { useState, useEffect } from 'react';
import { NavItem } from '../../types';
import { MenuIcon, CloseIcon } from '../icons/InterfaceIcons';
import ThemeSwitcher from '../ui/ThemeSwitcher';

interface NavbarProps {
  navItems: NavItem[];
}

const Navbar: React.FC<NavbarProps> = ({ navItems }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const genericHamburgerLine = `h-0.5 w-6 my-1 rounded-full bg-brand-teal-dark dark:bg-brand-teal-light transition ease transform duration-300`;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-brand-dark-bg/95 shadow-lg backdrop-blur-md py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        <a href="#home" className="text-3xl font-playfair font-bold text-brand-teal-dark dark:text-brand-teal-light hover:text-brand-teal-medium dark:hover:text-brand-teal-DEFAULT transition-colors">
          Derma<span className="text-brand-teal-medium dark:text-brand-teal-DEFAULT">Aesthetic</span>
        </a>
        
        <div className="flex items-center space-x-4">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8 items-center" role="navigation" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-gray-700 dark:text-brand-dark-text-secondary hover:text-brand-teal dark:hover:text-brand-teal-light font-medium pb-1 border-b-2 border-transparent hover:border-brand-teal-medium dark:hover:border-brand-teal-light transition-all duration-300 ease-in-out transform hover:-translate-y-px"
              >
                {item.label}
              </a>
            ))}
          </nav>
          
          <ThemeSwitcher />

          {/* Mobile Navigation Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex flex-col h-10 w-10 border-2 border-transparent rounded justify-center items-center group focus:outline-none"
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
            >
              <div className={`${genericHamburgerLine} ${isOpen ? "rotate-45 translate-y-2 opacity-100 group-hover:opacity-100" : "opacity-100 group-hover:opacity-100"}`} />
              <div className={`${genericHamburgerLine} ${isOpen ? "opacity-0" : "opacity-100 group-hover:opacity-100"}`} />
              <div className={`${genericHamburgerLine} ${isOpen ? "-rotate-45 -translate-y-2 opacity-100 group-hover:opacity-100" : "opacity-100 group-hover:opacity-100"}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white dark:bg-brand-dark-bg shadow-xl transition-all duration-300 ease-in-out transform origin-top ${
          isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col items-center py-4 space-y-3" role="navigation" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-700 dark:text-brand-dark-text-secondary hover:text-brand-teal dark:hover:text-brand-teal-light font-medium py-2 text-lg"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
