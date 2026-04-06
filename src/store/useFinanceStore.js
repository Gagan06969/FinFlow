import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { MOCK_TRANSACTIONS } from '../data/mockData';

export const useFinanceStore = create(
  persist(
    (set, get) => ({
      // State
      role: 'admin', // 'admin' | 'viewer'
      darkMode: false,
      activeView: 'overview',
      transactions: MOCK_TRANSACTIONS,
      searchQuery: '',
      filters: {
        category: 'All',
        type: 'All',
        status: 'All',
      },
      sortConfig: {
        key: 'date',
        direction: 'desc',
      },

      // Actions
      setActiveView: (view) => set({ activeView: view }),
      setRole: (role) => set({ role }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
      setSortConfig: (key) => set((state) => {
        const direction = state.sortConfig.key === key && state.sortConfig.direction === 'asc' ? 'desc' : 'asc';
        return { sortConfig: { key, direction } };
      }),

      // Transaction Actions (Admin Only)
      addTransaction: (transaction) => set((state) => ({
        transactions: [{ ...transaction, id: Date.now() }, ...state.transactions],
      })),
      editTransaction: (id, updated) => set((state) => ({
        transactions: state.transactions.map((t) => (t.id === id ? { ...t, ...updated } : t)),
      })),
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id),
      })),

      // Derived Selectors
      getStats: () => {
        const { transactions } = get();
        const income = transactions
          .filter((t) => t.type === 'credit')
          .reduce((acc, t) => acc + t.amount, 0);
        const expenses = transactions
          .filter((t) => t.type === 'debit')
          .reduce((acc, t) => acc + Math.abs(t.amount), 0);
        const balance = income - expenses;
        const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

        return { balance, income, expenses, savingsRate };
      },

      getFilteredTransactions: () => {
        const { transactions, searchQuery, filters, sortConfig } = get();
        let result = [...transactions];

        // Search
        if (searchQuery) {
          result = result.filter(
            (t) =>
              t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
              t.category.toLowerCase().includes(searchQuery.toLowerCase())
          );
        }

        // Filter
        if (filters.category !== 'All') result = result.filter((t) => t.category === filters.category);
        if (filters.type !== 'All') result = result.filter((t) => t.type === filters.type);
        if (filters.status !== 'All') result = result.filter((t) => t.status === filters.status);

        // Sort
        result.sort((a, b) => {
          let aVal = a[sortConfig.key];
          let bVal = b[sortConfig.key];

          if (sortConfig.key === 'amount') {
            aVal = Math.abs(aVal);
            bVal = Math.abs(bVal);
          }

          if (typeof aVal === 'string') {
            aVal = aVal.toLowerCase();
            bVal = bVal.toLowerCase();
          }

          if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
          if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
          return 0;
        });

        return result;
      },
    }),
    {
      name: 'finflow-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
