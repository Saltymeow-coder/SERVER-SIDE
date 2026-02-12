export interface Package {
  id: string;
  name: string;
  category: 'hotel' | 'restaurant' | 'transfer' | 'excursion' | 'sea-activity';
  description: string;
  price: number;
  duration: string;
  image: string;
  rating: number;
  location: string;
  features: string[];
  available: boolean;
}

export interface User {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  role: 'customer' | 'admin';
  isActive: boolean;
  createdAt: string;
}

export interface CartItem {
  package: Package;
  quantity: number;
  date: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  paymentMethod: string;
  createdAt: string;
}

export interface CustomerQuery {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  subject: string;
  message: string;
  status: 'open' | 'in-progress' | 'resolved';
  createdAt: string;
  response?: string;
}
