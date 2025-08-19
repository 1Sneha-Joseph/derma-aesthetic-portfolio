import React, { useState } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { Service, IconProps } from '../../types';
import { SERVICES_DATA } from '../../constants';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface ServiceCardProps {
  service: Service;
  onViewMore: (service: Service) => void;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onViewMore, index }) => {
  const IconComponent = service.icon;
  return (
    <div 
      className="bg-white dark:bg-brand-dark-bg-light rounded-xl shadow-lg dark:shadow-brand-dark-border/30 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="relative h-56">
        <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        {IconComponent && (
          <div className="absolute top-4 left-4 bg-white/80 dark:bg-brand-dark-bg/80 p-3 rounded-full shadow-md">
            <IconComponent className="w-8 h-8 text-brand-teal-medium dark:text-brand-teal-light" />
          </div>
        )}
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-2">{service.title}</h3>
        <p className="text-gray-600 dark:text-brand-dark-text-secondary font-lato text-sm mb-4 flex-grow">{service.shortDescription}</p>
        <Button onClick={() => onViewMore(service)} variant="outline" className="mt-auto w-full group-hover:bg-brand-teal-medium group-hover:text-white dark:group-hover:text-brand-dark-bg">
          Learn More
        </Button>
      </div>
    </div>
  );
};


interface ServicesSectionProps {
  id: string;
}

const servicesBgUtility = 'bg-layered-accent-light dark:bg-layered-accent-dark';

const ServicesSection: React.FC<ServicesSectionProps> = ({ id }) => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const handleViewMore = (service: Service) => {
    setSelectedService(service);
  };

  const closeModal = () => {
    setSelectedService(null);
  };

  return (
    <SectionWrapper 
      id={id} 
      title="Our Premier Services" 
      subtitle="Discover a range of treatments designed to enhance your natural beauty and well-being."
      bgUtilityClass={servicesBgUtility}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES_DATA.map((service, index) => (
          <ServiceCard key={service.id} service={service} onViewMore={handleViewMore} index={index} />
        ))}
      </div>

      {selectedService && (
        <Modal isOpen={!!selectedService} onClose={closeModal} title={selectedService.title}>
          <div className="space-y-6">
            <img src={selectedService.image} alt={selectedService.title} className="w-full h-64 object-cover rounded-lg mb-4 shadow-lg" />
            
            <div>
              <h4 className="text-xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-2">Description</h4>
              <p className="text-gray-700 dark:text-brand-dark-text-primary font-lato leading-relaxed">{selectedService.longDescription}</p>
            </div>

            <div>
              <h4 className="text-xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-2">Treatment Details</h4>
              <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-brand-dark-text-primary font-lato">
                <li><strong>Procedure:</strong> {selectedService.details.procedure}</li>
                <li><strong>Duration:</strong> {selectedService.details.duration}</li>
                {selectedService.details.recovery && <li><strong>Recovery:</strong> {selectedService.details.recovery}</li>}
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-2">Key Benefits</h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                {selectedService.details.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start text-gray-700 dark:text-brand-dark-text-primary font-lato">
                    <svg className="w-5 h-5 text-brand-teal-medium dark:text-brand-teal-light mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {selectedService.beforeAfter && selectedService.beforeAfter.length > 0 && (
              <div>
                <h4 className="text-xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-3">Results Showcase</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedService.beforeAfter.map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <div>
                        <p className="text-sm font-semibold text-center text-gray-600 dark:text-brand-dark-text-secondary mb-1">Before</p>
                        <img src={item.before} alt={`Before ${idx+1}`} className="w-full h-auto object-cover rounded-md shadow-md"/>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-center text-gray-600 dark:text-brand-dark-text-secondary mb-1">After</p>
                        <img src={item.after} alt={`After ${idx+1}`} className="w-full h-auto object-cover rounded-md shadow-md"/>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
             <Button onClick={closeModal} className="mt-6 w-full" variant="secondary">Close Details</Button>
          </div>
        </Modal>
      )}
    </SectionWrapper>
  );
};

export default ServicesSection;