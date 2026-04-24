export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  isFeatured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Category = 'All' | 'Electronics' | 'Fashion' | 'Home' | 'Accessories';

export const CATEGORIES: Category[] = ['All', 'Electronics', 'Fashion', 'Home', 'Accessories'];

export interface User {
  id: string;
  name: string;
  email: string;
  address?: string;
  city?: string;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Pro Phone 15',
    description: 'The latest flagship smartphone with incredible camera and performance.',
    price: 999.99,
    category: 'Electronics',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5885dcb5-d424-465c-b499-a20a055c9cc9/product-phone-5c780598-1777012065092.webp',
    rating: 4.8,
    reviews: 124,
    stock: 15,
    isFeatured: true
  },
  {
    id: '2',
    name: 'Noise Cancel Headphones',
    description: 'Immerse yourself in music with industry-leading noise cancellation.',
    price: 349.99,
    category: 'Electronics',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5885dcb5-d424-465c-b499-a20a055c9cc9/product-headphones-d80cb13a-1777012065270.webp',
    rating: 4.9,
    reviews: 89,
    stock: 22,
    isFeatured: true
  },
  {
    id: '3',
    name: 'RGB Mechanical Keyboard',
    description: 'Professional grade mechanical keyboard with customizable RGB lighting.',
    price: 129.99,
    category: 'Accessories',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5885dcb5-d424-465c-b499-a20a055c9cc9/product-keyboard-b6eac167-1777012065546.webp',
    rating: 4.7,
    reviews: 56,
    stock: 10
  },
  {
    id: '4',
    name: 'Traveler Backpack',
    description: 'Durable and stylish backpack perfect for daily commute and travel.',
    price: 79.99,
    category: 'Fashion',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5885dcb5-d424-465c-b499-a20a055c9cc9/product-backpack-59a1d543-1777012066043.webp',
    rating: 4.6,
    reviews: 210,
    stock: 45
  },
  {
    id: '5',
    name: 'Smart Fitness Watch',
    description: 'Track your health and stay connected with this modern smartwatch.',
    price: 199.99,
    category: 'Electronics',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/5885dcb5-d424-465c-b499-a20a055c9cc9/product-watch-tech-9fe446cb-1777012066442.webp',
    rating: 4.5,
    reviews: 142,
    stock: 30,
    isFeatured: true
  }
];