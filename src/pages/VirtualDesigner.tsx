import { useState } from 'react';
import { Footer } from '../components/Footer';
import { CarCustomizer } from '../components/CarCustomizer';
import { Palette, Wrench, Sparkles } from 'lucide-react';
import { useCurrency } from '../contexts/CurrencyContext';

const baseCars = [
  {
    id: 1,
    name: 'Tesla Model S',
    basePrice: 94990,
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80',
    category: 'Electric'
  },
  {
    id: 2,
    name: 'BMW M4',
    basePrice: 73400,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
    category: 'Luxury'
  },
  {
    id: 3,
    name: 'Porsche 911',
    basePrice: 106100,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
    category: 'Sports'
  },
  {
    id: 4,
    name: 'Mercedes-Benz S-Class',
    basePrice: 114500,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80',
    category: 'Luxury'
  },
  {
    id: 5,
    name: 'Audi RS7',
    basePrice: 117500,
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80',
    category: 'Performance'
  },
  {
    id: 6,
    name: 'Range Rover Sport',
    basePrice: 83000,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80',
    category: 'SUV'
  }
];

export default function VirtualDesigner() {
  const [selectedCar, setSelectedCar] = useState<typeof baseCars[0] | null>(null);
  const { formatPrice } = useCurrency();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h1 className="mb-4">Virtual Car Designer</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Customize your dream car with our advanced virtual designer. Choose colors, wheels, interiors, and premium features to create your perfect vehicle.
            </p>
          </div>
          
          {/* Feature Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <Palette className="w-12 h-12 mx-auto mb-3" />
              <h3 className="mb-2">Exterior & Interior</h3>
              <p className="text-sm opacity-90">Choose from premium colors and finishes</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <Wrench className="w-12 h-12 mx-auto mb-3" />
              <h3 className="mb-2">Wheels & Performance</h3>
              <p className="text-sm opacity-90">Select custom wheels and upgrades</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <Sparkles className="w-12 h-12 mx-auto mb-3" />
              <h3 className="mb-2">Premium Add-ons</h3>
              <p className="text-sm opacity-90">Enhance with luxury features</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {!selectedCar ? (
          <div>
            <div className="text-center mb-12">
              <h2 className="mb-4">Choose Your Base Model</h2>
              <p className="text-gray-600">Select a vehicle to start customizing</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {baseCars.map((car) => (
                <div
                  key={car.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer group"
                  onClick={() => setSelectedCar(car)}
                >
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={car.image}
                      alt={car.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm mb-3">
                      {car.category}
                    </div>
                    <h3 className="mb-2">{car.name}</h3>
                    <div className="flex items-baseline justify-between mb-4">
                      <span className="text-2xl text-blue-600">
                        {formatPrice(car.basePrice)}
                      </span>
                      <span className="text-sm text-gray-500">Base Price</span>
                    </div>
                    <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center gap-2">
                      <Palette className="w-5 h-5" />
                      Customize This Car
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <CarCustomizer
            car={selectedCar}
            onBack={() => setSelectedCar(null)}
          />
        )}
      </div>

      <Footer />
    </div>
  );
}