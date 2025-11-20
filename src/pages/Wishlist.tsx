import React from 'react';
import { useWishlist } from '../contexts/WishlistContext';
import { sampleCars } from '../data/sampleCars';
import { CarCard } from '../components/CarCard';
import { Button } from '../components/ui/button';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Wishlist: React.FC = () => {
  const { wishlist, clearWishlist } = useWishlist();

  const wishlistCars = sampleCars.filter((car) => wishlist.includes(car.id));

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-red-500 fill-red-500" />
            <h1 className="text-3xl">My Wishlist</h1>
          </div>
          {wishlistCars.length > 0 && (
            <Button variant="outline" onClick={clearWishlist}>
              Clear Wishlist
            </Button>
          )}
        </div>

        {wishlistCars.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl text-gray-600 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-500 mb-6">
              Start adding cars you love to your wishlist
            </p>
            <Link to="/shop">
              <Button>
                <ShoppingBag className="w-4 h-4 mr-2" />
                Browse Cars
              </Button>
            </Link>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-6">
              {wishlistCars.length} {wishlistCars.length === 1 ? 'car' : 'cars'} in your wishlist
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {wishlistCars.map((car) => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
