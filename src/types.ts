export interface Media {
  id: number;
  url: string;
  type: 'image' | 'video';
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  soldQuantity: number;
  averageRating?: number;
  reviewCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  media?: Media[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'USER' | 'ADMIN';
}

export interface OrderItem {
  id: number;
  quantity: number;
  price: number;
  product: Product;
}

export interface Order {
  id: number;
  userId: number;
  totalAmount: number;
  state: string;
  orderDate: string;
  deliveryDate: string | null;
  address: string;
  isFestivalOrder: boolean;
  occasion: string | null;
  approvalStatus: string | null;
  createdAt: string;
  updatedAt: string;
  user?: User;
  orderItems?: OrderItem[];
}

export interface Payment {
  id: number;
  orderId: number;
  amount: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';
  gateway: 'STRIPE' | 'RAZORPAY';
  transactionId: string;
  createdAt: string;
  updatedAt: string;
  Order?: Order;
}

export interface Carrier {
  id: number;
  name: string;
  contactEmail: string;
  contactPhone: string;
  trackingUrl: string;
}

export interface Shipment {
  id: number;
  orderId: number;
  carrierId: number;
  trackingNumber: string;
  status: 'PENDING' | 'IN_TRANSIT' | 'DELIVERED' | 'CANCELLED';
  createdAt: string;
  updatedAt: string;
  Order?: Order;
  Carrier?: Carrier;
}

export interface Setting {
  id: number;
  key: string;
  value: string;
}

export interface Review {
  id: number;
  userId: number;
  productId: number;
  rating: number;
  comment?: string;
  createdAt: string;
  User?: {
    name: string;
  };
}