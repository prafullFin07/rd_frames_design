import { Service, GalleryItem, Testimonial } from './types';

// BRAND INFO
export const BRAND_NAME = "RD Frame Design";
export const WHATSAPP_NUMBER = "918080876906"; // Format without '+'
export const INSTAGRAM_HANDLE = "rd_framedesign"; 
export const CONTACT_EMAIL = "contact@rdframedesign.com";

// WHATSAPP HELPERS
export const createWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

// NAVIGATION
export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

/**
 * --- HOW TO UPDATE IMAGES ---
 * 1. To use your own images, place your files in the 'public' folder.
 * 2. Use paths starting with '/' to reference public folder contents (e.g., '/images/gallery/my-image.webp').
 */

// Common Sizes
const STANDARD_FRAME_SIZES = ["8x12 inch (A4)", "12x18 inch (A3)", "16x24 inch", "20x30 inch", "24x36 inch"];

// DATA: SERVICES
export const SERVICES: Service[] = [
  {
    id: 'rd-local-design',
    title: "RD Custom Design",
    description: "Our signature custom design from the RD Frame Design collection.",
    // Using absolute path for consistency
    image: "/images/gallery/love-couple-frame.webp", 
    priceStart: "₹1499",
    availableSizes: STANDARD_FRAME_SIZES
  },
  {
    id: 'mosaic',
    title: "Mosaic Art Frames",
    description: "Hundreds of small photos coming together to form one main big picture. The perfect anniversary gift.",
    image: "https://images.unsplash.com/photo-1563293883-8255ba46a7c3?q=80&w=800&auto=format&fit=crop", 
    priceStart: "₹999",
    availableSizes: ["12x18 inch (A3)", "16x24 inch", "20x30 inch", "24x36 inch"]
  },
  {
    id: 'oil-paint',
    title: "Digital Oil Painting",
    description: "We convert your normal mobile photos into a classy digital oil painting look with a premium matte frame.",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb392796a5?q=80&w=800&auto=format&fit=crop", 
    priceStart: "₹1299",
    availableSizes: STANDARD_FRAME_SIZES
  },
  {
    id: 'collage',
    title: "Custom Collages",
    description: "Combine 5-10 of your favorite memories into a sleek, organized layout. Great for birthdays.",
    image: "https://images.unsplash.com/photo-1554048612-387768052bf7?q=80&w=800&auto=format&fit=crop", 
    priceStart: "₹899",
    availableSizes: STANDARD_FRAME_SIZES
  },
  {
    id: 'baby-stats',
    title: "Baby Birth Stats",
    description: "A cute frame displaying birth time, weight, and date along with the baby's first photo.",
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop", 
    priceStart: "₹799",
    availableSizes: ["8x12 inch (A4)", "12x15 inch", "12x18 inch (A3)"]
  },
  {
    id: 'couple-sketch',
    title: "Pencil Sketch Effect",
    description: "A minimalistic and artistic black and white pencil sketch effect for couple portraits.",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800&auto=format&fit=crop", 
    priceStart: "₹699",
    availableSizes: STANDARD_FRAME_SIZES
  },
  {
    id: 'polaroid',
    title: "Polaroid Style",
    description: "Retro-style prints with custom captions, hung on a rope or framed in a grid.",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800&auto=format&fit=crop", 
    priceStart: "₹599",
    availableSizes: ["3x4 inch (Set of 12)", "3x4 inch (Set of 24)", "4x4 inch (Set of 12)"]
  }
];

// DATA: GALLERY
// Using absolute paths matching the user's folder structure: public/images/gallery/
export const INITIAL_GALLERY: GalleryItem[] = [
  { 
    id: '1', 
    title: 'Baby Birthday Calendar', 
    category: 'Kids', 
    src: '/images/gallery/baby-birthday-calendar.webp' 
  },
  { 
    id: '2', 
    title: 'Birthday Dada Frame', 
    category: 'Family', 
    src: '/images/gallery/birthday-dada-frame.webp' 
  },
  { 
    id: '3', 
    title: 'Brother Sister Love', 
    category: 'Siblings', 
    src: '/images/gallery/brother-sister-frame.webp' 
  },
  { 
    id: '4', 
    title: 'Friends Birthday', 
    category: 'Friends', 
    src: '/images/gallery/friends-birthday-frame.webp' 
  },
  { 
    id: '5', 
    title: 'Birthday Gift', 
    category: 'Occasions', 
    src: '/images/gallery/happy-birthday-sir.webp' 
  },
  { 
    id: '6', 
    title: 'Couple Love Frame', 
    category: 'Love', 
    src: '/images/gallery/love-couple-frame.webp' 
  },
];

// DATA: REVIEWS
export const REVIEWS: Testimonial[] = [
  { id: '1', name: "Anjali S.", rating: 5, text: "The frame quality is top-notch! I ordered one for my husband's birthday and he loved it." },
  { id: '2', name: "Rahul M.", rating: 5, text: "Excellent photo editing. They turned a blurry mobile photo into a beautiful sharp frame." },
  { id: '3', name: "Priya K.", rating: 4, text: "Delivery was fast and the packaging was very secure. Highly recommended for gifts." },
];