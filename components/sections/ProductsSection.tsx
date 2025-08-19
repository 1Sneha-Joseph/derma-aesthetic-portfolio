import React, { useState } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import { Product } from '../../types';
import { PRODUCTS_DATA } from '../../constants';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onViewDetails, index }) => {
  return (
    <div 
      className="bg-white dark:bg-brand-dark-bg-light rounded-xl shadow-lg dark:shadow-brand-dark-border/30 overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="relative h-72">
        <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center">
            <Button onClick={() => onViewDetails(product)} variant="primary" size="sm" className="mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 transform group-hover:translate-y-0 translate-y-2">
                View Details
            </Button>
        </div>
        {product.price && (
          <div className="absolute top-3 right-3 bg-brand-teal-medium text-white dark:text-brand-dark-bg text-sm font-semibold px-3 py-1 rounded-full shadow-md">
            {product.price}
          </div>
        )}
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="text-xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-1">{product.name}</h3>
        <p className="text-gray-500 dark:text-brand-dark-text-secondary font-lato text-xs italic mb-2">{product.tagline}</p>
        <p className="text-gray-600 dark:text-brand-dark-text-primary font-lato text-sm mb-3 flex-grow">{product.description.substring(0,70)}...</p>
        <Button onClick={() => onViewDetails(product)} variant="outline" className="mt-auto w-full group-hover:bg-brand-teal-medium group-hover:text-white dark:group-hover:text-brand-dark-bg">
          Quick View
        </Button>
      </div>
    </div>
  );
};


interface ProductsSectionProps {
  id: string;
}

const productsBgUtility = 'bg-layered-accent-light dark:bg-layered-accent-dark';

const ProductsSection: React.FC<ProductsSectionProps> = ({ id }) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeModal = () => {
    setSelectedProduct(null);
  };

  return (
    <SectionWrapper 
      id={id} 
      title="Curated Skincare Products" 
      subtitle="Expertly selected products to complement your treatments and enhance your daily skincare ritual."
      bgUtilityClass={productsBgUtility}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRODUCTS_DATA.map((product, index) => (
          <ProductCard key={product.id} product={product} onViewDetails={handleViewDetails} index={index} />
        ))}
      </div>

      {selectedProduct && (
        <Modal isOpen={!!selectedProduct} onClose={closeModal} title={selectedProduct.name} size="lg">
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <img src={selectedProduct.imageUrl} alt={selectedProduct.name} className="w-full h-auto md:h-[450px] object-cover rounded-lg shadow-lg" />
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-1">Description</h4>
                <p className="text-gray-700 dark:text-brand-dark-text-primary font-lato leading-relaxed">{selectedProduct.description}</p>
              </div>
              
              <div>
                <h4 className="text-lg font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-1">Key Uses</h4>
                <ul className="list-disc list-inside text-gray-700 dark:text-brand-dark-text-primary font-lato space-y-0.5">
                  {selectedProduct.uses.map((use, idx) => <li key={idx}>{use}</li>)}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-1">Star Ingredients</h4>
                <p className="text-gray-700 dark:text-brand-dark-text-primary font-lato text-sm">{selectedProduct.ingredients.join(', ')}</p>
              </div>

              <div>
                <h4 className="text-lg font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light mb-1">Application Tips</h4>
                <p className="text-gray-700 dark:text-brand-dark-text-primary font-lato">{selectedProduct.applicationTips}</p>
              </div>
              
              {selectedProduct.price && (
                <p className="text-2xl font-playfair font-bold text-brand-teal-dark dark:text-brand-teal-light mt-4">{selectedProduct.price}</p>
              )}
              
              <div className="mt-6">
                <Button onClick={closeModal} variant="outline" className="w-full">Close</Button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </SectionWrapper>
  );
};

export default ProductsSection;