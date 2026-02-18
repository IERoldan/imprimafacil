
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string;
  rating: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  linkText: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
