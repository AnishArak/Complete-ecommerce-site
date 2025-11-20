import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye, Heart, GitCompare } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useCurrency } from '../contexts/CurrencyContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useComparison } from '../contexts/ComparisonContext';
import { toast } from 'sonner@2.0.3';

interface Car {
  id: string | number;
  name: string;
  brand: string;
  price: number;
  image: string;
  stock: number;
}

interface CarCardProps {
  car: Car;
  onAddToCart?: () => void;
}

export function CarCard({ car, onAddToCart }: CarCardProps) {
  const { formatPrice, getCurrencyIcon } = useCurrency();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const { isInComparison, addToComparison, removeFromComparison, maxComparison, comparison } = useComparison();

  const carId = typeof car.id === 'string' ? parseInt(car.id) : car.id;
  const inWishlist = isInWishlist(carId);
  const inComparison = isInComparison(carId);

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(carId);
      toast.success('Removed from wishlist');
    } else {
      addToWishlist(carId);
      toast.success('Added to wishlist');
    }
  };

  const handleComparisonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inComparison) {
      removeFromComparison(carId);
      toast.success('Removed from comparison');
    } else {
      const success = addToComparison(carId);
      if (success) {
        toast.success('Added to comparison');
      } else {
        toast.error(`Maximum ${maxComparison} cars can be compared`);
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      <div className="relative aspect-[4/3] bg-gray-200">
        <ImageWithFallback
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover"
        />
        {car.stock === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white px-4 py-2 bg-red-600 rounded-md">
              Out of Stock
            </span>
          </div>
        )}
        {/* Wishlist & Compare Icons */}
        <div className="absolute top-2 right-2 flex gap-2">
          <button
            onClick={handleWishlistClick}
            className={`p-2 rounded-full shadow-md transition ${
              inWishlist
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={handleComparisonClick}
            className={`p-2 rounded-full shadow-md transition ${
              inComparison
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
            aria-label={inComparison ? 'Remove from comparison' : 'Add to comparison'}
          >
            <GitCompare className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="p-4">
        <div className="text-sm text-gray-500 mb-1">{car.brand}</div>
        <h3 className="text-lg mb-2">{car.name}</h3>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1 text-2xl text-blue-600">
            {getCurrencyIcon()}
            <span>{formatPrice(car.price).replace(/[$₹]/g, '')}</span>
          </div>
          <span className="text-sm text-gray-500">
            Stock: {car.stock}
          </span>
        </div>
        
        <div className="flex gap-2">
          <Link
            to={`/car/${car.id}`}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md transition"
          >
            <Eye className="w-4 h-4" />
            View
          </Link>
          
          {car.stock > 0 && (
            <button
              onClick={onAddToCart}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-md transition"
            >
              <ShoppingCart className="w-4 h-4" />
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
