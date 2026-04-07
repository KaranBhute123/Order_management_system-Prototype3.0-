import { create } from 'zustand';
import { Order, FilterOptions, DashboardStats } from '@/types';
import { orderAPI } from '@/services/api';

interface OrderStore {
  orders: Order[];
  filteredOrders: Order[];
  loading: boolean;
  error: string | null;
  filters: FilterOptions;

  // Actions
  fetchOrders: () => Promise<void>;
  setOrders: (orders: Order[]) => void;
  addOrder: (order: Order) => void;
  updateOrder: (orderId: string, updates: Partial<Order>) => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order['order_status']) => Promise<void>;
  setFilters: (filters: FilterOptions) => void;
  applyFilters: () => void;
  getStats: () => DashboardStats;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: [],
  filteredOrders: [],
  loading: false,
  error: null,
  filters: {},

  fetchOrders: async () => {
    set({ loading: true, error: null });
    try {
      const orders = await orderAPI.getAllOrders();
      set({ orders });
      get().applyFilters();
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to fetch orders' });
    } finally {
      set({ loading: false });
    }
  },

  setOrders: (orders) => {
    set({ orders });
    get().applyFilters();
  },

  addOrder: (order) => {
    set((state) => ({ orders: [order, ...state.orders] }));
    get().applyFilters();
  },

  updateOrder: async (orderId, updates) => {
    set({ loading: true, error: null });
    try {
      const updated = await orderAPI.updateOrder(orderId, updates);
      set((state) => ({
        orders: state.orders.map((o) => (o.order_id === orderId ? updated : o)),
      }));
      get().applyFilters();
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to update order' });
    } finally {
      set({ loading: false });
    }
  },

  updateOrderStatus: async (orderId, status) => {
    set({ loading: true, error: null });
    try {
      const updated = await orderAPI.updateOrderStatus(orderId, status);
      set((state) => ({
        orders: state.orders.map((o) => (o.order_id === orderId ? updated : o)),
      }));
      get().applyFilters();
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Failed to update order status' });
    } finally {
      set({ loading: false });
    }
  },

  setFilters: (filters) => {
    set({ filters });
    get().applyFilters();
  },

  applyFilters: () => {
    const { orders, filters } = get();
    let filtered = [...orders];

    if (filters.platform) {
      filtered = filtered.filter((o) => o.order_source === filters.platform);
    }

    if (filters.status) {
      filtered = filtered.filter((o) => o.order_status === filters.status);
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(
        (o) =>
          o.customer_details.customer_name.toLowerCase().includes(query) ||
          o.order_id.toLowerCase().includes(query)
      );
    }

    if (filters.dateRange?.start && filters.dateRange?.end) {
      const start = new Date(filters.dateRange.start);
      const end = new Date(filters.dateRange.end);
      filtered = filtered.filter((o) => {
        const orderDate = new Date(o.order_timestamp);
        return orderDate >= start && orderDate <= end;
      });
    }

    set({ filteredOrders: filtered });
  },

  getStats: () => {
    const { orders } = get();
    const ordersArray = Array.isArray(orders) ? orders : [];
    const totalOrders = ordersArray.length;
    const totalRevenue = ordersArray.reduce((sum, o) => sum + (o.order_total || 0), 0);
    const platformCommissions = ordersArray.reduce((sum, o) => sum + (o.platform_commission || 0), 0);
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const ordersOnTime = ordersArray.filter((o) => o.order_status === 'delivered').length;

    return {
      totalOrders,
      totalRevenue,
      platformCommissions,
      averageOrderValue,
      ordersOnTime,
    };
  },

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
