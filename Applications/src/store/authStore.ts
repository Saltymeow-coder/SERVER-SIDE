import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types';

interface AuthState {
  user: User | null;
  users: User[];
  login: (email: string, password: string) => { success: boolean; message: string };
  register: (userData: Omit<User, 'id' | 'role' | 'isActive' | 'createdAt'>) => { success: boolean; message: string };
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  getAllUsers: () => User[];
  toggleUserStatus: (userId: string) => void;
  resetPassword: (email: string) => { success: boolean; message: string; newPassword?: string };
}

const defaultAdmin: User = {
  id: 'admin-1',
  email: 'admin@westcoasttours.mu',
  password: 'Admin@123',
  firstName: 'System',
  lastName: 'Administrator',
  phone: '+230 5700 0000',
  address: 'Port Louis, Mauritius',
  role: 'admin',
  isActive: true,
  createdAt: new Date().toISOString()
};

const defaultCustomers: User[] = [
  {
    id: 'cust-1',
    email: 'john.doe@email.com',
    password: 'Customer@123',
    firstName: 'John',
    lastName: 'Doe',
    phone: '+230 5900 1234',
    address: '123 Beach Road, Grand Baie',
    role: 'customer',
    isActive: true,
    createdAt: '2024-01-15T10:00:00Z'
  },
  {
    id: 'cust-2',
    email: 'jane.smith@email.com',
    password: 'Customer@123',
    firstName: 'Jane',
    lastName: 'Smith',
    phone: '+230 5800 5678',
    address: '456 Ocean Drive, Flic en Flac',
    role: 'customer',
    isActive: true,
    createdAt: '2024-02-20T14:30:00Z'
  }
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      users: [defaultAdmin, ...defaultCustomers],

      login: (email, password) => {
        const users = get().users;
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        
        if (!user) {
          return { success: false, message: 'Invalid email or password' };
        }
        
        if (!user.isActive) {
          return { success: false, message: 'Your account has been deactivated. Please contact support.' };
        }
        
        set({ user });
        return { success: true, message: 'Login successful' };
      },

      register: (userData) => {
        const users = get().users;
        const existingUser = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
        
        if (existingUser) {
          return { success: false, message: 'Email already registered' };
        }
        
        const newUser: User = {
          ...userData,
          id: `cust-${Date.now()}`,
          role: 'customer',
          isActive: true,
          createdAt: new Date().toISOString()
        };
        
        set({ users: [...users, newUser], user: newUser });
        return { success: true, message: 'Registration successful' };
      },

      logout: () => set({ user: null }),

      updateProfile: (data) => {
        const currentUser = get().user;
        if (!currentUser) return;
        
        const updatedUser = { ...currentUser, ...data };
        const users = get().users.map(u => u.id === currentUser.id ? updatedUser : u);
        
        set({ user: updatedUser, users });
      },

      getAllUsers: () => get().users,

      toggleUserStatus: (userId) => {
        const users = get().users.map(u => 
          u.id === userId ? { ...u, isActive: !u.isActive } : u
        );
        set({ users });
      },

      resetPassword: (email) => {
        const users = get().users;
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        
        if (!user) {
          return { success: false, message: 'Email not found' };
        }
        
        const newPassword = `Reset${Math.random().toString(36).slice(-8)}`;
        const updatedUsers = users.map(u => 
          u.id === user.id ? { ...u, password: newPassword } : u
        );
        
        set({ users: updatedUsers });
        return { success: true, message: 'Password reset successful', newPassword };
      }
    }),
    {
      name: 'auth-storage'
    }
  )
);
