
export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  icon?: React.ElementType; // Optional: Icon component for the service
  longDescription: string;
  image: string; // Main image for the service card/modal
  details: {
    procedure: string;
    duration: string;
    recovery?: string;
    benefits: string[];
  };
  beforeAfter?: { before: string; after: string }[];
}

export enum ProfessionalCategory {
  DOCTORS = 'Doctors',
  THERAPISTS = 'Therapists',
  SUPPORT_STAFF = 'Support Staff',
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  specialization: string;
  category: ProfessionalCategory;
  imageUrl: string;
  bio: string;
  socialLinks?: { platform: 'linkedin' | 'twitter' | 'instagram'; url: string }[];
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  imageUrl: string;
  description: string;
  uses: string[];
  ingredients: string[];
  applicationTips: string;
  price?: string; // Optional
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string; // e.g., "Patient", "Medical Professional"
  rating?: number; // 1-5
  image?: string; // Optional author image
}

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
