import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import AdminLayout from '../components/layout/AdminLayout';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';

// Public pages
import HomePage from '../pages/shop/HomePage';
import CatalogPage from '../pages/shop/CatalogPage';
import ProductDetailPage from '../pages/shop/ProductDetailPage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import CartPage from '../pages/cart/CartPage';
import CheckoutPage from '../pages/checkout/CheckoutPage';
import OrderSuccessPage from '../pages/checkout/OrderSuccessPage';

// Protected pages
import ProfilePage from '../pages/account/ProfilePage';
import OrdersPage from '../pages/account/OrdersPage';

// Admin pages
import DashboardPage from '../pages/admin/DashboardPage';
import AdminProductsPage from '../pages/admin/ProductsPage';
import AdminOrdersPage from '../pages/admin/OrdersPage';
import AdminUsersPage from '../pages/admin/UsersPage';

const AppRouter: React.FC = () => {
  return (
    <Routes>
      {/* Public routes with main layout */}
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="urunler" element={<CatalogPage />} />
        <Route path="urun/:id" element={<ProductDetailPage />} />
        <Route path="sepet" element={<CartPage />} />
        <Route path="giris" element={<LoginPage />} />
        <Route path="kayit" element={<RegisterPage />} />
        
        {/* Protected routes */}
        <Route path="odeme" element={
          <ProtectedRoute>
            <CheckoutPage />
          </ProtectedRoute>
        } />
        <Route path="siparis-basarili" element={
          <ProtectedRoute>
            <OrderSuccessPage />
          </ProtectedRoute>
        } />
        <Route path="hesabim" element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        } />
        <Route path="siparislerim" element={
          <ProtectedRoute>
            <OrdersPage />
          </ProtectedRoute>
        } />
      </Route>

      {/* Admin routes */}
      <Route path="/admin" element={
        <AdminRoute>
          <AdminLayout />
        </AdminRoute>
      }>
        <Route index element={<DashboardPage />} />
        <Route path="urunler" element={<AdminProductsPage />} />
        <Route path="siparisler" element={<AdminOrdersPage />} />
        <Route path="kullanicilar" element={<AdminUsersPage />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;