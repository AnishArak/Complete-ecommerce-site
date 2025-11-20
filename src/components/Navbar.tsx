import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, Car, Wrench, LayoutDashboard, LogIn, LogOut, UserPlus, DollarSign, IndianRupee, Heart, GitCompare, Info, Phone, Palette } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useComparison } from '../contexts/ComparisonContext';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const { currency, setCurrency } = useCurrency();
  const { wishlist } = useWishlist();
  const { comparison } = useComparison();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = async () => {
    try {
      await logout();
      setIsOpen(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Car className="w-8 h-8 text-blue-500" />
            <span className="text-xl">CarZone</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className={`px-4 py-2 rounded-md transition ${
                isActive('/') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              className={`px-4 py-2 rounded-md transition ${
                isActive('/shop') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              Shop
            </Link>
            <Link
              to="/services"
              className={`px-4 py-2 rounded-md transition ${
                isActive('/services') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              Services
            </Link>
            <Link
              to="/virtual-designer"
              className={`px-4 py-2 rounded-md transition ${
                isActive('/virtual-designer') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              Virtual Designer
            </Link>
            <Link
              to="/about"
              className={`px-4 py-2 rounded-md transition ${
                isActive('/about') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              className={`px-4 py-2 rounded-md transition ${
                isActive('/contact') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              Contact
            </Link>
            {user && (
              <Link
                to="/dashboard"
                className={`flex items-center space-x-1 px-4 py-2 rounded-md transition ${
                  isActive('/dashboard') ? 'bg-blue-600' : 'hover:bg-gray-800'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>
            )}
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-2">
            {/* Currency Selector */}
            <div className="flex items-center bg-gray-800 rounded-md overflow-hidden">
              <button
                onClick={() => setCurrency('USD')}
                className={`inline-flex items-center justify-center gap-1 px-3 py-2 transition-colors ${
                  currency === 'USD' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <DollarSign className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">USD</span>
              </button>
              <button
                onClick={() => setCurrency('INR')}
                className={`inline-flex items-center justify-center gap-1 px-3 py-2 transition-colors ${
                  currency === 'INR' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <IndianRupee className="w-4 h-4 flex-shrink-0" />
                <span className="text-sm">INR</span>
              </button>
            </div>

            <Link
              to="/wishlist"
              className="relative px-4 py-2 rounded-md hover:bg-gray-800 transition flex items-center space-x-2"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
              <span>Wishlist</span>
            </Link>

            <Link
              to="/compare"
              className="relative px-4 py-2 rounded-md hover:bg-gray-800 transition flex items-center space-x-2"
            >
              <GitCompare className="w-5 h-5" />
              {comparison.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {comparison.length}
                </span>
              )}
              <span>Compare</span>
            </Link>

            <Link
              to="/cart"
              className="relative px-4 py-2 rounded-md hover:bg-gray-800 transition flex items-center space-x-2"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
              <span>Cart</span>
            </Link>

            {user ? (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-300">Hi, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="flex items-center space-x-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md transition"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/signup"
                  className="flex items-center space-x-1 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md transition"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Sign Up</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md hover:bg-gray-800"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {/* Currency Selector - Mobile */}
            <div className="px-3 py-2">
              <div className="text-xs text-gray-400 mb-2">Currency</div>
              <div className="flex items-center bg-gray-800 rounded-md overflow-hidden">
                <button
                  onClick={() => setCurrency('USD')}
                  className={`flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 transition-colors ${
                    currency === 'USD' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <DollarSign className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">USD</span>
                </button>
                <button
                  onClick={() => setCurrency('INR')}
                  className={`flex-1 inline-flex items-center justify-center gap-1 px-3 py-2 transition-colors ${
                    currency === 'INR' ? 'bg-blue-600 text-white' : 'text-gray-300 hover:bg-gray-700'
                  }`}
                >
                  <IndianRupee className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">INR</span>
                </button>
              </div>
            </div>
            
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${
                isActive('/') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              Home
            </Link>
            <Link
              to="/shop"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${
                isActive('/shop') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              Shop
            </Link>
            <Link
              to="/services"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${
                isActive('/services') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              Services
            </Link>
            <Link
              to="/virtual-designer"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${
                isActive('/virtual-designer') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              Virtual Designer
            </Link>
            <Link
              to="/about"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${
                isActive('/about') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              About
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className={`block px-3 py-2 rounded-md ${
                isActive('/contact') ? 'bg-blue-600' : 'hover:bg-gray-800'
              }`}
            >
              Contact
            </Link>
            {user && (
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className={`flex items-center space-x-1 px-3 py-2 rounded-md ${
                  isActive('/dashboard') ? 'bg-blue-600' : 'hover:bg-gray-800'
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Dashboard</span>
              </Link>
            )}
            <Link
              to="/wishlist"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-gray-800"
            >
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5" />
                <span>Wishlist</span>
              </div>
              {wishlist.length > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link
              to="/compare"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-gray-800"
            >
              <div className="flex items-center space-x-2">
                <GitCompare className="w-5 h-5" />
                <span>Compare</span>
              </div>
              {comparison.length > 0 && (
                <span className="bg-blue-500 text-white text-xs rounded-full px-2 py-1">
                  {comparison.length}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-gray-800"
            >
              <div className="flex items-center space-x-2">
                <ShoppingCart className="w-5 h-5" />
                <span>Cart</span>
              </div>
              {totalItems > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1">
                  {totalItems}
                </span>
              )}
            </Link>

            {user ? (
              <div className="px-3 py-2 space-y-2">
                <div className="text-sm text-gray-300">Hi, {user.name}</div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center space-x-1 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md transition"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="px-3 py-2 space-y-2">
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center space-x-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md transition"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Login</span>
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center space-x-1 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-md transition"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Sign Up</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}