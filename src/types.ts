export type Category = 'Laptop' | 'Smartphone' | 'Kamera' | 'Tablet' | 'Console' | 'Aksesoris' | 'Gadget Lainnya';

export type ProductStatus = 'Ready' | 'Sold' | 'Booking';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  brand: string;
  condition: number;
  status: ProductStatus;
  images: string[];
  description: string;
  specs: string;
  minus: string;
  guarantee: string;
  batteryHealth?: number | null;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
}

export interface DeviceRequest {
  id: string;
  deviceName: string;
  budget: number;
  color: string;
  conditionMinimal: string;
  createdAt: string;
}

export interface TradeInRequest {
  id: string;
  deviceType: string;
  condition: string;
  photoUrl?: string;
  estimatedPrice: number;
  createdAt: string;
}
