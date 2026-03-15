import { create } from 'zustand';
import { Cart, CartItem } from '../types/cart.types';
import cartService from '../services/cart.service';
import toast from 'react-hot-toast';

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, quantity: number) => Promise<void>;
  updateCartItem: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  clearCart: () => Promise<void>;
  getItemCount: () => number;
  getTotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: null,
  isLoading: false,

  fetchCart: async () => {
    try {
      set({ isLoading: true });
      const cart = await cartService.getCart();
      set({ cart, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      // Kullanıcı giriş yapmamışsa hata göstermeyebiliriz
    }
  },

  addToCart: async (productId: string, quantity: number) => {
    try {
      set({ isLoading: true });
      const cart = await cartService.addToCart({ productId, quantity });
      set({ cart, isLoading: false });
      toast.success('Ürün sepete eklendi');
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  updateCartItem: async (itemId: string, quantity: number) => {
    try {
      set({ isLoading: true });
      const cart = await cartService.updateCartItem(itemId, { quantity });
      set({ cart, isLoading: false });
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  removeFromCart: async (itemId: string) => {
    try {
      set({ isLoading: true });
      const cart = await cartService.removeFromCart(itemId);
      set({ cart, isLoading: false });
      toast.success('Ürün sepetten kaldırıldı');
    } catch (error) {
      set({ isLoading: false });
      throw error;
    }
  },

  clearCart: async () => {
    try {
      await cartService.clearCart();
      set({ cart: null });
    } catch (error) {
      throw error;
    }
  },

  getItemCount: () => {
    const { cart } = get();
    return cart?.itemCount || 0;
  },

  getTotal: () => {
    const { cart } = get();
    return cart?.total || 0;
  },
}));