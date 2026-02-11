
export type View = 'login' | 'main';
export type Tab = 'home' | 'shop' | 'chat' | 'user';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
