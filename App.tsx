
import React from 'react';
import Navbar from './components/layout/Navbar';
import HomeSection from './components/sections/HomeSection';
import AboutSection from './components/sections/AboutSection';
import ServicesSection from './components/sections/ServicesSection';
import TeamSection from './components/sections/TeamSection';
import ProductsSection from './components/sections/ProductsSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import ContactSection from './components/sections/ContactSection';
import Footer from './components/layout/Footer';
import { NAV_ITEMS } from './constants';
import { ThemeProvider } from './context/ThemeContext';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="bg-brand-white dark:bg-brand-dark-bg min-h-screen flex flex-col transition-colors duration-300">
        <Navbar navItems={NAV_ITEMS} />
        <main className="flex-grow">
          <HomeSection id="home" />
          <AboutSection id="about" />
          <ServicesSection id="services" />
          <TeamSection id="team" />
          <ProductsSection id="products" />
          <TestimonialsSection id="testimonials" />
          <ContactSection id="contact" />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;