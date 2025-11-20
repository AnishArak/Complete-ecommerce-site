import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'sonner@2.0.3';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { WishlistProvider } from './contexts/WishlistContext';
import { ComparisonProvider } from './contexts/ComparisonContext';
import { Navbar } from './components/Navbar';
import { ComparisonBar } from './components/ComparisonBar';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ShopEnhanced } from './pages/ShopEnhanced';
import { CarDetail } from './pages/CarDetail';
import { Services } from './pages/Services';
import { Cart } from './pages/Cart';
import { Checkout } from './pages/Checkout';
import { Dashboard } from './pages/Dashboard';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Wishlist } from './pages/Wishlist';
import { Compare } from './pages/Compare';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import VirtualDesigner from './pages/VirtualDesigner';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CurrencyProvider>
          <WishlistProvider>
            <ComparisonProvider>
              <CartProvider>
                <div className="min-h-screen bg-gray-50">
                  <Navbar />
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/shop" element={<ShopEnhanced />} />
                    <Route path="/shop-backend" element={<Shop />} />
                    <Route path="/car/:id" element={<CarDetail />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/virtual-designer" element={<VirtualDesigner />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                    <Route path="/compare" element={<Compare />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                  </Routes>
                  <ComparisonBar />
                  <Toaster position="top-right" richColors />
                </div>
              </CartProvider>
            </ComparisonProvider>
          </WishlistProvider>
        </CurrencyProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}