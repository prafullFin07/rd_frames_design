export interface Service {
  id: string;
  title: string;
  description: string;
  image: string;
  priceStart?: string;
  availableSizes?: string[];
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
}