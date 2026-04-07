export interface OrderItem {
  item_id: string;
  item_name: string;
  quantity: number;
  price: number;
  special_instructions?: string;
}

export interface Order {
  order_id: string;
  order_source: 'swiggy' | 'zomato' | 'doordash' | 'ubereats' | 'website' | 'whatsapp' | 'email' | 'call';
  order_channel: 'delivery_platform' | 'direct' | 'voice' | 'messaging';
  order_timestamp: string;
  customer_details: {
    customer_name: string;
    phone_number: string;
    delivery_address: string;
    email?: string;
  };
  items: OrderItem[];
  order_total: number;
  delivery_charge: number;
  platform_commission: number;
  order_status: 'draft' | 'confirmed' | 'approved' | 'billing' | 'delivered';
  delivery_platform?: string;
  payment_status: 'pending' | 'completed' | 'failed';
  notes?: string;
}

export interface ChannelStats {
  channelName: string;
  channelType: 'delivery_platform' | 'direct' | 'voice' | 'messaging';
  totalOrders: number;
  totalRevenue: number;
  averageOrderValue: number;
  status: 'active' | 'inactive';
  lastOrderTime?: string;
}

export type OrderChannel = 'delivery_platform' | 'direct' | 'voice' | 'messaging';
export type OrderSource = 'swiggy' | 'zomato' | 'doordash' | 'ubereats' | 'website' | 'whatsapp' | 'email' | 'call';

export interface FilterOptions {
  platform?: string;
  channel?: OrderChannel;
  source?: OrderSource;
  status?: string;
  dateRange?: {
    start: string;
    end: string;
  };
  searchQuery?: string;
}

export interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  platformCommissions: number;
  averageOrderValue: number;
  ordersOnTime: number;
}
