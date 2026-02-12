import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Order, CartItem } from '../types';

interface OrderState {
  orders: Order[];
  createOrder: (userId: string, items: CartItem[], paymentMethod: string) => Order;
  getUserOrders: (userId: string) => Order[];
  getAllOrders: () => Order[];
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

const sampleOrders: Order[] = [
  {
    id: 'ord-sample-1',
    userId: 'cust-1',
    items: [
      {
        package: {
          id: 'h1',
          name: 'Le Morne Luxury Resort',
          category: 'hotel',
          description: 'Experience ultimate luxury',
          price: 450,
          duration: 'Per Night',
          image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
          rating: 4.9,
          location: 'Le Morne',
          features: ['Private Beach', 'Spa & Wellness'],
          available: true
        },
        quantity: 3,
        date: '2024-12-15'
      }
    ],
    total: 1350,
    status: 'completed',
    paymentMethod: 'Credit Card',
    createdAt: '2024-11-20T10:30:00Z'
  },
  {
    id: 'ord-sample-2',
    userId: 'cust-1',
    items: [
      {
        package: {
          id: 's1',
          name: 'Dolphin Watching & Snorkeling',
          category: 'sea-activity',
          description: 'Swim with wild dolphins',
          price: 95,
          duration: '4 Hours',
          image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
          rating: 4.9,
          location: 'Tamarin Bay',
          features: ['Wild Dolphins', 'Snorkeling Gear'],
          available: true
        },
        quantity: 2,
        date: '2024-12-18'
      }
    ],
    total: 190,
    status: 'confirmed',
    paymentMethod: 'PayPal',
    createdAt: '2024-12-01T14:00:00Z'
  }
];

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: sampleOrders,

      createOrder: (userId, items, paymentMethod) => {
        const total = items.reduce((sum, item) => sum + item.package.price * item.quantity, 0);
        const newOrder: Order = {
          id: `ord-${Date.now()}`,
          userId,
          items,
          total,
          status: 'confirmed',
          paymentMethod,
          createdAt: new Date().toISOString()
        };

        set({ orders: [...get().orders, newOrder] });
        return newOrder;
      },

      getUserOrders: (userId) => {
        const threeMonthsAgo = new Date();
        threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
        
        return get().orders
          .filter(order => order.userId === userId && new Date(order.createdAt) >= threeMonthsAgo)
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      },

      getAllOrders: () => get().orders.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),

      updateOrderStatus: (orderId, status) => {
        set({
          orders: get().orders.map(order =>
            order.id === orderId ? { ...order, status } : order
          )
        });
      }
    }),
    {
      name: 'order-storage'
    }
  )
);
