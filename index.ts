export type Platform = 'Facebook' | 'Instagram' | 'TikTok' | 'YouTube';

export interface User {
  id: string;
  email: string;
  password: string;
  displayName: string;
  logo?: string;
  balance: number;
  createdAt: Date;
}

export interface Product {
  id: string;
  sellerId: string;
  sellerName: string;
  platform: Platform;
  price: number;
  description: string;
  accountDetails: string;
  createdAt: Date;
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  productId: string;
  product: Product;
  status: 'completed' | 'disputed';
  createdAt: Date;
}

export interface WithdrawRequest {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  paymentMethod: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: Date;
}

export interface Dispute {
  id: string;
  orderId: string;
  userId: string;
  userName: string;
  productId: string;
  productDescription: string;
  issue: string;
  status: 'open' | 'resolved' | 'rejected';
  createdAt: Date;
}

export interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  message: string;
  status: 'open' | 'resolved';
  createdAt: Date;
}

export interface Favorite {
  id: string;
  userId: string;
  productId: string;
}