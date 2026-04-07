import { create } from 'zustand';
import { Order, FilterOptions, DashboardStats, ChannelStats, OrderSource } from '@/types';
import { orderAPI } from '@/services/api';

// Channel configuration
export const CHANNEL_CONFIG = {
  delivery_platforms: [
    { id: 'swiggy', name: 'Swiggy', icon: '🍔', color: 'bg-red-50', textColor: 'text-red-700' },
    { id: 'zomato', name: 'Zomato', icon: '🍕', color: 'bg-blue-50', textColor: 'text-blue-700' },
    { id: 'doordash', name: 'DoorDash', icon: '🚗', color: 'bg-green-50', textColor: 'text-green-700' },
    { id: 'ubereats', name: 'UberEats', icon: '🚙', color: 'bg-purple-50', textColor: 'text-purple-700' },
  ],
  direct_channels: [
    { id: 'website', name: 'Website', icon: '🌐', color: 'bg-indigo-50', textColor: 'text-indigo-700' },
    { id: 'own_delivery', name: 'Own Delivery', icon: '🏠', color: 'bg-amber-50', textColor: 'text-amber-700' },
  ],
  messaging_channels: [
    { id: 'whatsapp', name: 'WhatsApp', icon: '💬', color: 'bg-green-50', textColor: 'text-green-700' },
    { id: 'email', name: 'Email', icon: '📧', color: 'bg-cyan-50', textColor: 'text-cyan-700' },
  ],
  voice_channels: [
    { id: 'call', name: 'Phone Call', icon: '☎️', color: 'bg-orange-50', textColor: 'text-orange-700' },
  ],
};

interface OrderStore {
  orders: Order[];
  filteredOrders: Order[];
  loading: boolean;
  error: string | null;
  filters: FilterOptions;
  selectedChannel?: OrderSource;

  // Actions
  fetchOrders: () => Promise<void>;
  setOrders: (orders: Order[]) => void;
  addOrder: (order: Order) => void;
  updateOrder: (orderId: string, updates: Partial<Order>) => Promise<void>;
  updateOrderStatus: (orderId: string, status: Order['order_status']) => Promise<void>;
  setFilters: (filters: FilterOptions) => void;
  setSelectedChannel: (channel?: OrderSource) => void;
  applyFilters: () => void;
  getStats: () => DashboardStats;
  getChannelStats: (source: OrderSource) => ChannelStats;
  getAllChannelStats: () => ChannelStats[];
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: [],
  filteredOrders: [],
  loading: false,
  error: null,
  filters: {},
  selectedChannel: undefined,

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

  setSelectedChannel: (channel) => {
    set({ selectedChannel: channel });
    get().applyFilters();
  },

  applyFilters: () => {
    const { orders, filters, selectedChannel } = get();
    let filtered = [...orders];

    if (selectedChannel) {
      filtered = filtered.filter((o) => o.order_source === selectedChannel);
    } else if (filters.platform) {
      filtered = filtered.filter((o) => o.order_source === filters.platform);
    } else if (filters.source) {
      filtered = filtered.filter((o) => o.order_source === filters.source);
    }

    if (filters.channel) {
      filtered = filtered.filter((o) => o.order_channel === filters.channel);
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

  getChannelStats: (source: OrderSource) => {
    const { orders } = get();
    const channelOrders = orders.filter((o) => o.order_source === source);
    const totalOrders = channelOrders.length;
    const totalRevenue = channelOrders.reduce((sum, o) => sum + (o.order_total || 0), 0);
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const lastOrder = channelOrders[0];

    // Get channel name from config
    let channelName = source;
    let channelType: 'delivery_platform' | 'direct' | 'voice' | 'messaging' = 'direct';

    const allChannels = [
      ...CHANNEL_CONFIG.delivery_platforms,
      ...CHANNEL_CONFIG.direct_channels,
      ...CHANNEL_CONFIG.messaging_channels,
      ...CHANNEL_CONFIG.voice_channels,
    ];

    const channelConfig = allChannels.find((ch) => ch.id === source);
    if (channelConfig) {
      channelName = channelConfig.name;
    }

    if (CHANNEL_CONFIG.delivery_platforms.find((ch) => ch.id === source)) {
      channelType = 'delivery_platform';
    } else if (CHANNEL_CONFIG.messaging_channels.find((ch) => ch.id === source)) {
      channelType = 'messaging';
    } else if (CHANNEL_CONFIG.voice_channels.find((ch) => ch.id === source)) {
      channelType = 'voice';
    }

    return {
      channelName,
      channelType,
      totalOrders,
      totalRevenue,
      averageOrderValue,
      status: totalOrders > 0 ? 'active' : 'inactive',
      lastOrderTime: lastOrder?.order_timestamp,
    };
  },

  getAllChannelStats: () => {
    const allSources: OrderSource[] = ['swiggy', 'zomato', 'doordash', 'ubereats', 'website', 'whatsapp', 'email', 'call'];
    return allSources.map((source) => get().getChannelStats(source)).filter((s) => s.totalOrders > 0);
  },

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));
