
export enum UserRole {
  TOURIST = 'TOURIST',
  GUIDE = 'GUIDE',
  ADMIN = 'ADMIN'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  preferences?: string[];
}

export interface Destination {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  category: string;
}

export interface Booking {
  id: string;
  userId: string;
  destinationId: string;
  date: string;
  travelers: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  destinationName: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: Date;
  isAi?: boolean;
}

export interface Package {
  id: string;
  title: string;
  duration: string;
  cost: number;
  includes: string[];
  image: string;
}
