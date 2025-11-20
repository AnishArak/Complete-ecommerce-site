import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Package, Shield } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useCart } from '../contexts/CartContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useRecentlyViewed } from '../hooks/useRecentlyViewed';
import { FinancingCalculator } from '../components/FinancingCalculator';
import { ReviewsSection } from '../components/ReviewsSection';
import { RecentlyViewed } from '../components/RecentlyViewed';

export function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const { formatPrice, getCurrencyIcon } = useCurrency();

  // Track recently viewed
  const carIdNum = id ? parseInt(id) : null;
  useRecentlyViewed(carIdNum);

  useEffect(() => {
    fetchCar();
  }, [id]);

  const fetchCar = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-35830eb0/cars/${id}`,
        {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }
      );
      
      const data = await response.json();
      
      if (response.ok) {
        setCar(data.car);
      } else {
        toast.error('Car not found');
        navigate('/shop');
      }
    } catch (error) {
      console.error('Error fetching car:', error);
      toast.error('Failed to load car details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (car) {
      addToCart(car, quantity);
      toast.success(`${quantity} x ${car.name} added to cart!`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!car) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/shop')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Shop
        </button>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Image */}
            <div className="aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden">
              <ImageWithFallback
                src={car.image}
                alt={car.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div>
              <div className="text-sm text-gray-500 mb-2">{car.brand}</div>
              <h1 className="text-4xl mb-4">{car.name}</h1>
              
              <div className="flex items-center gap-2 text-4xl text-blue-600 mb-6">
                {getCurrencyIcon()}
                <span>{formatPrice(car.price).replace(/[$₹]/g, '')}</span>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">
                {car.description}
              </p>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Package className="w-6 h-6 text-blue-600" />
                  <div>
                    <div className="text-sm text-gray-600">Stock Available</div>
                    <div className="font-medium">{car.stock} units</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Shield className="w-6 h-6 text-blue-600" />
                  <div>
                    <div className="text-sm text-gray-600">Warranty</div>
                    <div className="font-medium">3 Years</div>
                  </div>
                </div>
              </div>

              {/* Add to Cart */}
              {car.stock > 0 ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">Quantity</label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-50"
                      >
                        -
                      </button>
                      <span className="w-16 text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(car.stock, quantity + 1))}
                        className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-md hover:bg-gray-50"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-lg"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>

                  <div className="flex items-center justify-center gap-1 text-center text-gray-600">
                    <span>Total:</span>
                    {getCurrencyIcon()}
                    <span>{formatPrice(car.price * quantity).replace(/[$₹]/g, '')}</span>
                  </div>
                </div>
              ) : (
                <div className="p-4 bg-red-50 border border-red-200 rounded-md text-red-600 text-center">
                  Out of Stock
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Financing Calculator & Reviews */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <FinancingCalculator carPrice={car.price} />
          <ReviewsSection carId={parseInt(id || '0')} />
        </div>

        {/* Recently Viewed */}
        <RecentlyViewed currentCarId={parseInt(id || '0')} />
      </div>
    </div>
  );
}
