import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Car, Wrench, Shield, Award, ArrowRight, Palette, Box } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { CarCard } from '../components/CarCard';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const [featuredCars, setFeaturedCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchFeaturedCars();
  }, []);

  const fetchFeaturedCars = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-35830eb0/cars`,
        {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }
      );
      
      const data = await response.json();
      
      if (response.ok) {
        setFeaturedCars(data.cars.filter((car: any) => car.featured).slice(0, 4));
      }
    } catch (error) {
      console.error('Error fetching featured cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (car: any) => {
    addToCart(car, 1);
    toast.success(`${car.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-blue-900 to-blue-700">
        <div className="absolute inset-0 opacity-20">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-6xl mb-6">
              Find Your Dream Car
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Premium vehicles and professional garage services all in one place
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="px-8 py-4 bg-white text-blue-900 rounded-md hover:bg-blue-50 transition flex items-center gap-2"
              >
                Browse Cars
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/virtual-designer"
                className="px-8 py-4 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition flex items-center gap-2"
              >
                <Palette className="w-5 h-5" />
                Design Your Car
              </Link>
              <Link
                to="/services"
                className="px-8 py-4 bg-blue-800 text-white rounded-md hover:bg-blue-900 transition border border-blue-600"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Car className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-2">Premium Selection</h3>
              <p className="text-gray-600">
                Curated collection of luxury and performance vehicles
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Wrench className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-2">Expert Service</h3>
              <p className="text-gray-600">
                Professional garage services from certified technicians
              </p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-2">Trusted Platform</h3>
              <p className="text-gray-600">
                Secure transactions and reliable customer support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Virtual Designer Promo */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full mb-6">
                <Palette className="w-5 h-5" />
                <span className="text-sm">NEW FEATURE</span>
              </div>
              <h2 className="text-4xl md:text-5xl mb-6">
                Design Your Dream Car Virtually
              </h2>
              <p className="text-xl mb-8 text-purple-100">
                Customize every detail of your perfect car with our advanced virtual designer. Choose colors, wheels, interiors, and premium features with real-time pricing.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <span>8 Exterior Colors & Premium Finishes</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <span>6 Luxury Interior Options</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <span>10+ Performance & Luxury Add-ons</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                    ✓
                  </div>
                  <span>Real-time Price Calculator</span>
                </li>
              </ul>
              <Link
                to="/virtual-designer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-600 rounded-lg hover:bg-purple-50 transition shadow-lg"
              >
                <Palette className="w-5 h-5" />
                Start Designing Now
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&q=80"
                  alt="Virtual Car Designer"
                  className="w-full h-full object-cover rounded-xl"
                />
                <div className="absolute -bottom-4 -right-4 bg-white text-purple-600 rounded-xl p-6 shadow-2xl">
                  <div className="text-sm mb-1">Starting From</div>
                  <div className="text-3xl">$73,400</div>
                  <div className="text-sm text-gray-600 mt-1">+ Customizations</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Featured Vehicles</h2>
            <p className="text-xl text-gray-600">
              Hand-picked premium cars available now
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredCars.map((car: any) => (
                <CarCard
                  key={car.id}
                  car={car}
                  onAddToCart={() => handleAddToCart(car)}
                />
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
            >
              View All Cars
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="w-16 h-16 mx-auto mb-6 text-blue-400" />
          <h2 className="text-4xl mb-4">Need Maintenance?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Book professional garage services for your vehicle. From oil changes to full diagnostics.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-900 rounded-md hover:bg-blue-50 transition"
          >
            Browse Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}