import apiClient from './api.client';
import { Product, ProductFilters } from '../types/product.types';
import { ApiResponse, PaginatedResponse } from '../types/api.types';

class ProductService {
  async getProducts(filters?: ProductFilters): Promise<PaginatedResponse<Product>> {
    return apiClient.get('/products', filters);
  }

  async getProduct(id: string): Promise<Product> {
    const response = await apiClient.get<ApiResponse<Product>>(`/products/${id}`);
    return response.data;
  }

  async getFeaturedProducts(): Promise<Product[]> {
    const response = await apiClient.get<ApiResponse<Product[]>>('/products/featured');
    return response.data;
  }

  async searchProducts(query: string): Promise<Product[]> {
    const response = await apiClient.get<ApiResponse<Product[]>>('/products/search', { q: query });
    return response.data;
  }
}

export default new ProductService();