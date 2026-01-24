
export interface Product {
  id: string;
  name: string;
  category: 'Essential Veggies' | 'Rooted Veggies' | 'Leafy Greens' | 'Gourds & Pods' | 'Fruits' | 'Dairy';
  marketPrice: number;
  f2fPrice: number;
  unit: string;
  image: string;
  isOrganic?: boolean;
}

export interface Community {
  id: string;
  name: string;
  ordersToday: number;
}

export interface CartItem extends Product {
  quantity: number;
  subscription?: 'Once' | 'Daily' | 'Alternate';
}

export interface Farmer {
  id: string;
  name: string;
  location: string;
  specialty: string;
  image: string;
  story: string;
}
