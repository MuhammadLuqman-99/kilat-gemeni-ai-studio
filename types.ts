export interface Product {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  features: string[];
  tags: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name placeholder
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  stats: string;
}
