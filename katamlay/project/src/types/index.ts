export interface Formation {
  id: string;
  title: string;
  duration: string;
  level: 'Débutant' | 'Intermédiaire' | 'Avancé';
  description: string;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'formation' | 'conseil';
}

export interface Project {
  id: string;
  title: string;
  category: 'Web' | 'Conseil' | 'Formation';
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  message: string;
  image: string;
  rating: number;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  website?: string;
}