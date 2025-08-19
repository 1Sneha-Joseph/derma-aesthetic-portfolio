
import React, { useEffect } from 'react';
import { CloseIcon } from '../icons/InterfaceIcons';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title, size = 'md' }) => {
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Add class to html for dark mode modal overlay scrollbar consistency
      document.documentElement.classList.add('modal-open');
      window.addEventListener('keydown', handleEsc);
    } else {
      document.body.style.overflow = 'auto';
      document.documentElement.classList.remove('modal-open');
    }
    return () => {
      document.body.style.overflow = 'auto';
      document.documentElement.classList.remove('modal-open');
      window.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-2xl', 
    xl: 'max-w-4xl',
    full: 'max-w-full h-full'
  };
  
  const currentSizeClass = sizeClasses[size] || sizeClasses.lg;


  return (
    <div 
      className="fixed inset-0 z-[100] bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300 animate-fade-in"
      onClick={onClose} 
    >
      <div 
        className={`bg-white dark:bg-brand-dark-bg-light rounded-xl shadow-2xl dark:shadow-brand-dark-border/50 w-full ${currentSizeClass} max-h-[90vh] flex flex-col transform transition-all duration-300 animate-fade-in-up`}
        onClick={(e) => e.stopPropagation()} 
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-brand-dark-border">
          {title && <h3 className="text-2xl font-playfair font-semibold text-brand-teal-dark dark:text-brand-teal-light">{title}</h3>}
          <button 
            onClick={onClose} 
            className="text-gray-400 dark:text-brand-dark-text-secondary hover:text-brand-teal-dark dark:hover:text-brand-teal-light transition-colors p-1 rounded-full hover:bg-gray-100 dark:hover:bg-brand-dark-border"
            aria-label="Close modal"
          >
            <CloseIcon size={24} />
          </button>
        </div>
        <div className="p-5 md:p-6 overflow-y-auto flex-grow text-gray-700 dark:text-brand-dark-text-primary">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;