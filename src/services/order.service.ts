import apiClient from './api.client';
import { Order, CreateOrderRequest } from '../types/order.types';
import { ApiResponse, PaginatedResponse } from '../types/api.types';

class OrderService {
  async createOrder(orderData: CreateOrderRequest): Promise<Order> {
    const response = await apiClient.post<ApiResponse<Order>>('/orders', orderData);
    return response.data;
  }

  async getOrders(page = 1, limit = 10): Promise<PaginatedResponse<Order>> {
    return apiClient.get('/orders', { page, limit });
  }

  async getOrder(id: string): Promise<Order> {
    const response = await apiClient.get<ApiResponse<Order>>(`/orders/${id}`);
    return response.data;
  }
}

export default new OrderService();