import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Cart() {
  const { items, removeFromCart, updateQuantity, totalAmount } = useCart();
  const navigate = useNavigate();
  const { formatPrice, getCurrencyIcon } = useCurrency();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h2 className="text-2xl mb-2">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-6">
              Start adding some amazing vehicles to your cart!
            </p>
            <button
              onClick={() => navigate('/shop')}
              className="px-8 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Browse Cars
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.carId} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex gap-6">
                  {/* Image */}
                  <div className="w-32 h-24 flex-shrink-0 bg-gray-200 rounded-md overflow-hidden">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex justify-between mb-2">
                      <div>
                        <div className="text-sm text-gray-500">{item.brand}</div>
                        <h3 className="text-xl">{item.name}</h3>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.carId)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => updateQuantity(item.carId, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-12 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.carId, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center justify-end gap-1 text-sm text-gray-500">
                          {getCurrencyIcon()}
                          <span>{formatPrice(item.price).replace(/[$₹]/g, '')} each</span>
                        </div>
                        <div className="flex items-center justify-end gap-1 text-xl text-blue-600">
                          {getCurrencyIcon()}
                          <span>{formatPrice(item.price * item.quantity).replace(/[$₹]/g, '')}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-2xl mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <div className="flex items-center gap-1">
                    {getCurrencyIcon()}
                    <span>{formatPrice(totalAmount).replace(/[$₹]/g, '')}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (8%)</span>
                  <div className="flex items-center gap-1">
                    {getCurrencyIcon()}
                    <span>{formatPrice(totalAmount * 0.08).replace(/[$₹]/g, '')}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between text-xl">
                    <span>Total</span>
                    <div className="flex items-center gap-1 text-blue-600">
                      {getCurrencyIcon()}
                      <span>{formatPrice(totalAmount * 1.08).replace(/[$₹]/g, '')}</span>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
              >
                Proceed to Checkout
              </button>

              <button
                onClick={() => navigate('/shop')}
                className="w-full mt-3 px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-50 transition"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
