export type PageId = 'home' | 'about' | 'products' | 'process' | 'gallery' | 'certifications' | 'contact';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  image: string;
  description: string;
  highlights: string[];
  specs: {
    composition: string;
    weight: string;
    sizes: string;
    moq: string; // Minimum Order Quantity
  };
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: 'factory-exterior' | 'production-line' | 'sewing-operators' | 'textiles-fabrics' | 'apparel-products' | 'quality-control' | 'shipping-packaging' | 'buyer-meetings';
  description: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  fullName: string;
  image: string;
  authority: string;
  description: string;
  complianceRatio: string;
}

export interface ProcessStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  image: string;
  details: string[];
}

export interface CapacityMetric {
  id: string;
  label: string;
  value: string;
  subtext: string;
  iconName: string;
}
