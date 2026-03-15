import { create } from 'zustand';

interface UiState {
  isMobileMenuOpen: boolean;
  isCartDrawerOpen: boolean;
  currentTheme: 'light' | 'dark';
  toggleMobileMenu: () => void;
  toggleCartDrawer: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
}

export const useUiStore = create<UiState>((set) => ({
  isMobileMenuOpen: false,
  isCartDrawerOpen: false,
  currentTheme: 'light',

  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  toggleCartDrawer: () => set((state) => ({ isCartDrawerOpen: !state.isCartDrawerOpen })),
  setTheme: (theme) => set({ currentTheme: theme }),
}));