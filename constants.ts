
import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'inflable',
    name: 'Castillo Inflable',
    description: 'Nuestro exclusivo castillo inflable, ideal para niños. Seguridad y diversión garantizada para tu evento.',
    imageUrl: 'https://images.unsplash.com/photo-1572508589584-94d778209eb9?auto=format&fit=crop&q=80&w=800',
    pricePerHour: 70,
    category: 'inflable'
  },
  {
    id: 'bolas',
    name: '6 Bolas Choconas',
    description: 'Set de 6 esferas choconas para competencias divertidas y seguras. ¡La emoción del choque!',
    imageUrl: 'https://images.unsplash.com/photo-1517130038641-a774d04afb3c?auto=format&fit=crop&q=80&w=800',
    pricePerHour: 60,
    category: 'bolas'
  },
  {
    id: 'carros',
    name: '4 Carros Eléctricos',
    description: 'Diversión sobre ruedas con nuestros 4 carros eléctricos para los más pequeños.',
    imageUrl: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=800',
    pricePerHour: 50,
    category: 'carros'
  }
];
