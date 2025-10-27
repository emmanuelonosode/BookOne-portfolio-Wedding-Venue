
export interface Venue {
  name: string;
  description: string;
  capacity: string;
  imageUrl: string;
  location: string;
  rating: number;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  date: string;
}