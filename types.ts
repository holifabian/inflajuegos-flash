
export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  pricePerHour: number;
  category: 'inflable' | 'bolas' | 'carros';
}
