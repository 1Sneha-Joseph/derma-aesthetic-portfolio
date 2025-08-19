
import React from 'react';
import { IconProps } from '../../types';

// Example: SparklesIcon for Rejuvenation
export const SparklesIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={size} height={size} className={className} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L1.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.25 7.5l.813 2.846a4.5 4.5 0 012.153 2.153L24.063 15l-2.846.813a4.5 4.5 0 01-2.153 2.153L16.217 21l-.813-2.846a4.5 4.5 0 01-2.153-2.153L10.398 15l2.846-.813a4.5 4.5 0 012.153-2.153L18.25 7.5z" />
  </svg>
);

// Example: UsersIcon for "Clients Served" or Team
export const UsersIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={size} height={size} className={className} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-3.741-5.013M15 18.72a9.057 9.057 0 01-3-.479 3 3 0 01-3.741 5.013M12 3c2.755 0 5.455.232 8.083.678V5.25a2.25 2.25 0 01-2.25 2.25H6.25A2.25 2.25 0 014 5.25V3.678A16.89 16.89 0 0112 3zM12 12.75a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zM12 15a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.06 15c.176.711.666 1.346 1.256 1.763a9.057 9.057 0 01-3.001-.479 3.002 3.002 0 01-3.741 5.013M13.94 15c-.176.711-.666 1.346-1.256 1.763a9.057 9.057 0 003.001-.479 3.002 3.002 0 003.741 5.013M12 3a2.25 2.25 0 100 4.5 2.25 2.25 0 000-4.5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5c-.978 0-1.844-.226-2.625-.634a1.875 1.875 0 010-3.232c.78-.408 1.647-.634 2.625-.634m17.25 0c.978 0 1.844.226 2.625.634a1.875 1.875 0 010 3.232c-.78.408-1.647.634-2.625-.634M12 6.75a2.25 2.25 0 110-4.5 2.25 2.25 0 010 4.5z" />
  </svg>
);

// Example: AcademicCapIcon for "Years of Experience"
export const AcademicCapIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={size} height={size} className={className} {...props}>
    <path d="M12 14.25L5.25 9.75M12 14.25L18.75 9.75M12 14.25V21M12 3L20.25 7.5M12 3L3.75 7.5M12 3V7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

// Example: HeartIcon for "Patient Satisfaction" or Laser (placeholder)
export const HeartIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={size} height={size} className={className} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
  </svg>
);

// StarIcon Solid (for ratings)
export const StarIcon: React.FC<IconProps> = ({ size = 20, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width={size} height={size} className={className} {...props}>
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354l-4.502 2.872c-.997.608-2.23-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
  </svg>
);

// BeakerIcon for Products/Ingredients (example)
export const BeakerIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={size} height={size} className={className} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 6.083c-.943-.22-1.92-.333-2.917-.333C8.425 5.75 7 7.175 7 10.083v2.834c0 .728-.088 1.442-.258 2.125M14.25 6.083c.943-.22 1.92-.333 2.917-.333 2.891 0 4.333 1.425 4.333 4.333v2.834c0 .728.088 1.442.258 2.125M14.25 6.083v2.167c0 .86.383 1.642 1.017 2.167M8.75 18.25v2.167a1.5 1.5 0 001.5 1.5h3.5a1.5 1.5 0 001.5-1.5v-2.167M12 11.25V18.25" />
    </svg>
  );
  
// ChatBubbleBottomCenterTextIcon for Testimonials (example)
export const ChatBubbleBottomCenterTextIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={size} height={size} className={className} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 4.5l7.5 7.5-7.5 7.5M3.75 4.5h16.5v15H3.75V4.5zM7.5 12h9" /> {/* Simplified version */}
</svg>
);
  
// ShoppingBagIcon for Products (example)
export const ShoppingBagIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={size} height={size} className={className} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.658-.404 1.244-1.063. Courtney. H. (n.d.). 263C16.969 19.344 14.616 21 12 21s-4.969-1.656-6.194-4.237c-.658-.094-1.132-.684-1.062-1.263l1.263-12A2.25 2.25 0 018.25 6h7.5a2.25 2.25 0 012.25 2.25v.75" />
</svg>
);

// MapPinIcon for Contact (example, different from InterfaceIcons one if needed)
export const MapPinIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={size} height={size} className={className} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);

// UserGroupIcon for Team (Alternative to UsersIcon)
export const UserGroupIcon: React.FC<IconProps> = ({ size = 24, className = '', ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={size} height={size} className={className} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-3.741-5.013M15 18.72a9.057 9.057 0 01-3-.479 3 3 0 01-3.741 5.013M12 3c2.755 0 5.455.232 8.083.678V5.25a2.25 2.25 0 01-2.25 2.25H6.25A2.25 2.25 0 014 5.25V3.678A16.89 16.89 0 0112 3zM12 12.75a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" />
  </svg>
);
