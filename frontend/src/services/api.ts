import axios, { AxiosInstance } from 'axios';
import { Order } from '@/types';

const API_BASE_URL = (import.meta as any).env.VITE_API_URL || 'http://localhost:8001';

class OrderManagementAPI {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add interceptors if needed
    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
  }

  // Orders
  async getAllOrders(): Promise<Order[]> {
    const response = await this.api.get('/api/v1/orders');
    return response.data;
  }

  async getOrderById(orderId: string): Promise<Order> {
    const response = await this.api.get(`/api/v1/orders/${orderId}`);
    return response.data;
  }

  async createOrder(order: Partial<Order>): Promise<Order> {
    const response = await this.api.post('/api/v1/orders', order);
    return response.data;
  }

  async updateOrder(orderId: string, updates: Partial<Order>): Promise<Order> {
    const response = await this.api.patch(`/api/v1/orders/${orderId}`, updates);
    return response.data;
  }

  async updateOrderStatus(orderId: string, status: Order['order_status']): Promise<Order> {
    const response = await this.api.patch(`/api/v1/orders/${orderId}`, { order_status: status });
    return response.data;
  }

  // Test endpoints for development
  async getTestData(): Promise<any> {
    const response = await this.api.get('/test/data');
    return response.data;
  }

  async getSwiggyWebhook(): Promise<any> {
    const response = await this.api.get('/test/swiggy-webhook');
    return response.data;
  }

  async getZomatoWebhook(): Promise<any> {
    const response = await this.api.get('/test/zomato-webhook');
    return response.data;
  }

  async parseEmail(emailContent: string): Promise<any> {
    const response = await this.api.post('/test/parse-email', { email_content: emailContent });
    return response.data;
  }

  async getHealthStatus(): Promise<any> {
    const response = await this.api.get('/health');
    return response.data;
  }

  // Collaborators
  async getCollaborators(): Promise<any> {
    const response = await this.api.get('/api/v1/collaborators');
    return response.data;
  }

  async createCollaborator(data: any): Promise<any> {
    const response = await this.api.post('/api/v1/collaborators', data);
    return response.data;
  }

  async getCollaboratorDetails(collabId: string): Promise<any> {
    const response = await this.api.get(`/api/v1/collaborators/${collabId}`);
    return response.data;
  }

  async assignOrderToCollaborator(collabId: string, orderData: any): Promise<any> {
    const response = await this.api.post(`/api/v1/collaborators/${collabId}/orders`, orderData);
    return response.data;
  }

  async getCollaboratorOrders(collabId: string): Promise<any> {
    const response = await this.api.get(`/api/v1/collaborators/${collabId}/orders`);
    return response.data;
  }

  async updateCollaboratorOrderStatus(collabId: string, orderId: string, status: string): Promise<any> {
    const response = await this.api.patch(`/api/v1/collaborators/${collabId}/orders/${orderId}`, { status });
    return response.data;
  }

  async getCollaboratorsSummary(): Promise<any> {
    const response = await this.api.get('/api/v1/collaborators/stats/summary');
    return response.data;
  }
}

export const orderAPI = new OrderManagementAPI();
