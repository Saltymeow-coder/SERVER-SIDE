import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CustomerQuery } from '../types';

interface QueryState {
  queries: CustomerQuery[];
  submitQuery: (query: Omit<CustomerQuery, 'id' | 'status' | 'createdAt'>) => void;
  getUserQueries: (userId: string) => CustomerQuery[];
  getAllQueries: () => CustomerQuery[];
  updateQueryStatus: (queryId: string, status: CustomerQuery['status'], response?: string) => void;
}

const sampleQueries: CustomerQuery[] = [
  {
    id: 'q1',
    userId: 'cust-1',
    userName: 'John Doe',
    userEmail: 'john.doe@email.com',
    subject: 'Booking Modification Request',
    message: 'I would like to change my hotel reservation from 3 nights to 5 nights. Is this possible?',
    status: 'open',
    createdAt: '2024-12-10T09:00:00Z'
  },
  {
    id: 'q2',
    userId: 'cust-2',
    userName: 'Jane Smith',
    userEmail: 'jane.smith@email.com',
    subject: 'Refund Request',
    message: 'Due to unforeseen circumstances, I need to cancel my dolphin watching tour. Can I get a refund?',
    status: 'in-progress',
    createdAt: '2024-12-08T14:30:00Z',
    response: 'We are reviewing your request and will get back to you within 24 hours.'
  }
];

export const useQueryStore = create<QueryState>()(
  persist(
    (set, get) => ({
      queries: sampleQueries,

      submitQuery: (queryData) => {
        const newQuery: CustomerQuery = {
          ...queryData,
          id: `q-${Date.now()}`,
          status: 'open',
          createdAt: new Date().toISOString()
        };
        set({ queries: [...get().queries, newQuery] });
      },

      getUserQueries: (userId) => {
        return get().queries
          .filter(q => q.userId === userId)
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      },

      getAllQueries: () => get().queries.sort((a, b) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),

      updateQueryStatus: (queryId, status, response) => {
        set({
          queries: get().queries.map(q =>
            q.id === queryId ? { ...q, status, response: response || q.response } : q
          )
        });
      }
    }),
    {
      name: 'query-storage'
    }
  )
);
