import apiClient from './api.client';
import { Cart, AddToCartRequest, UpdateCartItemRequest } from '../types/cart.types';
import { ApiResponse } from '../types/api.types';

class CartService {
  async getCart(): Promise<Cart> {
    const response = await apiClient.get<ApiResponse<Cart>>('/cart');
    return response.data;
  }

  async addToCart(item: AddToCartRequest): Promise<Cart> {
    const response = await apiClient.post<ApiResponse<Cart>>('/cart/items', item);
    return response.data;
  }

  async updateCartItem(itemId: string, update: UpdateCartItemRequest): Promise<Cart> {
    const response = await apiClient.put<ApiResponse<Cart>>(`/cart/items/${itemId}`, update);
    return response.data;
  }

  async removeFromCart(itemId: string): Promise<Cart> {
    const response = await apiClient.delete<ApiResponse<Cart>>(`/cart/items/${itemId}`);
    return response.data;
  }

  async clearCart(): Promise<void> {
    await apiClient.delete('/cart');
  }
}

export default new CartService();