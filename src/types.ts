export type NavigationTab = 'home' | 'gallery' | 'videos';

export interface KeyFeature {
  number: string;
  label: string;
  subtext: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  description: string;
  aspect: 'portrait-tall' | 'portrait-standard' | 'portrait-compact';
  tag?: string;
  overlapOffset?: string; // CSS class for offset editorial effect
}

export interface PropertyVideo {
  id: string;
  title: string;
  category: string;
  duration: string;
  description: string;
  poster: string;
  videoUrl?: string;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}
