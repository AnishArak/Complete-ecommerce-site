import { useState } from 'react';
import { ArrowLeft, ShoppingCart, Save, Palette, Settings, Package, DollarSign } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { toast } from 'sonner@2.0.3';

interface CarCustomizerProps {
  car: {
    id: number;
    name: string;
    basePrice: number;
    image: string;
    category: string;
  };
  onBack: () => void;
}

const exteriorColors = [
  { name: 'Arctic White', code: '#F8F9FA', price: 0 },
  { name: 'Midnight Black', code: '#1A1A1A', price: 0 },
  { name: 'Racing Red', code: '#DC2626', price: 1500 },
  { name: 'Ocean Blue', code: '#2563EB', price: 1500 },
  { name: 'Forest Green', code: '#059669', price: 1500 },
  { name: 'Sunset Orange', code: '#EA580C', price: 2000 },
  { name: 'Royal Purple', code: '#7C3AED', price: 2000 },
  { name: 'Champagne Gold', code: '#D4AF37', price: 3500 }
];

const interiorOptions = [
  { name: 'Standard Fabric', color: '#4B5563', price: 0 },
  { name: 'Premium Leather - Black', color: '#1F2937', price: 3000 },
  { name: 'Premium Leather - Tan', color: '#92400E', price: 3000 },
  { name: 'Premium Leather - White', color: '#F3F4F6', price: 3500 },
  { name: 'Alcantara - Black', color: '#111827', price: 5000 },
  { name: 'Alcantara - Red', color: '#991B1B', price: 5000 }
];

const wheelOptions = [
  { name: '18" Standard Alloy', price: 0, image: '🔘' },
  { name: '19" Sport Alloy', price: 2500, image: '⚙️' },
  { name: '20" Performance', price: 4000, image: '⭕' },
  { name: '21" Carbon Fiber', price: 7500, image: '💠' }
];

const addOns = [
  { id: 'sunroof', name: 'Panoramic Sunroof', price: 2000, icon: '☀️' },
  { id: 'sound', name: 'Premium Sound System', price: 3500, icon: '🔊' },
  { id: 'seats', name: 'Heated & Ventilated Seats', price: 1800, icon: '🪑' },
  { id: 'autopilot', name: 'Advanced Autopilot', price: 8000, icon: '🤖' },
  { id: 'paint', name: 'Metallic Paint Protection', price: 1500, icon: '✨' },
  { id: 'lights', name: 'LED Matrix Headlights', price: 2200, icon: '💡' },
  { id: 'spoiler', name: 'Carbon Fiber Spoiler', price: 3000, icon: '🏎️' },
  { id: 'exhaust', name: 'Performance Exhaust', price: 4500, icon: '💨' },
  { id: 'suspension', name: 'Adaptive Air Suspension', price: 5500, icon: '⚡' },
  { id: 'hud', name: 'Head-up Display', price: 1200, icon: '📊' }
];

export function CarCustomizer({ car, onBack }: CarCustomizerProps) {
  const { addToCart } = useCart();
  const { formatPrice } = useCurrency();
  const [activeTab, setActiveTab] = useState<'exterior' | 'interior' | 'wheels' | 'addons'>('exterior');
  const [selectedExterior, setSelectedExterior] = useState(exteriorColors[0]);
  const [selectedInterior, setSelectedInterior] = useState(interiorOptions[0]);
  const [selectedWheels, setSelectedWheels] = useState(wheelOptions[0]);
  const [selectedAddOns, setSelectedAddOns] = useState<Set<string>>(new Set());

  const calculateTotalPrice = () => {
    let total = car.basePrice;
    total += selectedExterior.price;
    total += selectedInterior.price;
    total += selectedWheels.price;
    
    selectedAddOns.forEach(addonId => {
      const addon = addOns.find(a => a.id === addonId);
      if (addon) total += addon.price;
    });
    
    return total;
  };

  const toggleAddOn = (addonId: string) => {
    const newAddOns = new Set(selectedAddOns);
    if (newAddOns.has(addonId)) {
      newAddOns.delete(addonId);
    } else {
      newAddOns.add(addonId);
    }
    setSelectedAddOns(newAddOns);
  };

  const handleAddToCart = () => {
    const customizations = {
      exterior: selectedExterior.name,
      interior: selectedInterior.name,
      wheels: selectedWheels.name,
      addOns: Array.from(selectedAddOns).map(id => {
        const addon = addOns.find(a => a.id === id);
        return addon?.name || '';
      })
    };

    const customCar = {
      id: car.id + Date.now(), // Unique ID for custom configuration
      name: `${car.name} - Custom`,
      brand: car.category, // Use category as brand
      price: calculateTotalPrice(),
      image: car.image,
      customizations
    };

    addToCart(customCar, 1);
    toast.success('Custom car added to cart!');
  };

  const handleSaveConfiguration = () => {
    const config = {
      car: car.name,
      totalPrice: calculateTotalPrice(),
      customizations: {
        exterior: selectedExterior.name,
        interior: selectedInterior.name,
        wheels: selectedWheels.name,
        addOns: Array.from(selectedAddOns).map(id => addOns.find(a => a.id === id)?.name)
      }
    };
    
    localStorage.setItem(`car_config_${Date.now()}`, JSON.stringify(config));
    toast.success('Configuration saved successfully!');
  };

  const totalPrice = calculateTotalPrice();
  const customizationCost = totalPrice - car.basePrice;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Models
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h2 className="mb-2">{car.name}</h2>
            <p className="text-white/90">Customize your dream car</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-white/80 mb-1">Total Price</p>
            <p className="text-3xl">{formatPrice(totalPrice)}</p>
            {customizationCost > 0 && (
              <p className="text-sm text-white/90 mt-1">
                +{formatPrice(customizationCost)} in customizations
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-6">
        {/* Preview Section */}
        <div className="lg:col-span-2">
          <div className="bg-gray-100 rounded-xl p-8 mb-6">
            {/* Car Image with Color Overlay */}
            <div className="relative aspect-video rounded-lg overflow-hidden mb-4 bg-gradient-to-b from-gray-200 to-gray-300">
              <div 
                className="absolute inset-0 opacity-40"
                style={{ backgroundColor: selectedExterior.code }}
              />
              <img
                src={car.image}
                alt={car.name}
                className="relative w-full h-full object-cover"
              />
              {/* Color Indicator Badge */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full border-2 border-gray-300 shadow-sm"
                    style={{ backgroundColor: selectedExterior.code }}
                  />
                  <div>
                    <p className="text-xs text-gray-600">Exterior Color</p>
                    <p className="text-sm">{selectedExterior.name}</p>
                  </div>
                </div>
              </div>
              {/* Interior Color Badge */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg border-2 border-gray-300 shadow-sm"
                    style={{ backgroundColor: selectedInterior.color }}
                  />
                  <div>
                    <p className="text-xs text-gray-600">Interior</p>
                    <p className="text-sm">{selectedInterior.name.split(' - ')[0]}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Customization Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white rounded-lg p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  <div
                    className="w-10 h-10 rounded-full border-2 border-gray-300"
                    style={{ backgroundColor: selectedExterior.code }}
                  />
                </div>
                <p className="text-sm text-gray-600 mb-1">Exterior</p>
                <p className="text-sm">{selectedExterior.name}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {selectedExterior.price === 0 ? 'Included' : `+${formatPrice(selectedExterior.price)}`}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <div className="flex items-center justify-center mb-2">
                  <div
                    className="w-10 h-10 rounded-lg border-2 border-gray-300"
                    style={{ backgroundColor: selectedInterior.color }}
                  />
                </div>
                <p className="text-sm text-gray-600 mb-1">Interior</p>
                <p className="text-sm">{selectedInterior.name}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {selectedInterior.price === 0 ? 'Included' : `+${formatPrice(selectedInterior.price)}`}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <Settings className="w-10 h-10 mx-auto mb-2 text-blue-600" />
                <p className="text-sm text-gray-600 mb-1">Wheels</p>
                <p className="text-sm">{selectedWheels.name}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {selectedWheels.price === 0 ? 'Included' : `+${formatPrice(selectedWheels.price)}`}
                </p>
              </div>
              <div className="bg-white rounded-lg p-4 text-center">
                <DollarSign className="w-10 h-10 mx-auto mb-2 text-blue-600" />
                <p className="text-sm text-gray-600 mb-1">Add-ons</p>
                <p className="text-sm">{selectedAddOns.size} selected</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
            <button
              onClick={handleSaveConfiguration}
              className="bg-gray-200 text-gray-800 py-3 px-6 rounded-lg hover:bg-gray-300 transition-colors inline-flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Save Config
            </button>
          </div>
        </div>

        {/* Customization Options */}
        <div className="lg:col-span-1">
          {/* Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              onClick={() => setActiveTab('exterior')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'exterior'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Exterior
            </button>
            <button
              onClick={() => setActiveTab('interior')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'interior'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Interior
            </button>
            <button
              onClick={() => setActiveTab('wheels')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'wheels'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Wheels
            </button>
            <button
              onClick={() => setActiveTab('addons')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeTab === 'addons'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Add-ons
            </button>
          </div>

          {/* Options Content */}
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
            {activeTab === 'exterior' && (
              <div>
                <h3 className="mb-4">Exterior Color</h3>
                {exteriorColors.map((color) => (
                  <div
                    key={color.name}
                    onClick={() => setSelectedExterior(color)}
                    className={`flex items-center justify-between p-4 rounded-lg cursor-pointer mb-3 transition-all ${
                      selectedExterior.name === color.name
                        ? 'bg-blue-50 border-2 border-blue-600'
                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full border-2 border-gray-300"
                        style={{ backgroundColor: color.code }}
                      />
                      <span>{color.name}</span>
                    </div>
                    <span className="text-sm">
                      {color.price === 0 ? 'Included' : `+${formatPrice(color.price)}`}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'interior' && (
              <div>
                <h3 className="mb-4">Interior Option</h3>
                {interiorOptions.map((option) => (
                  <div
                    key={option.name}
                    onClick={() => setSelectedInterior(option)}
                    className={`flex items-center justify-between p-4 rounded-lg cursor-pointer mb-3 transition-all ${
                      selectedInterior.name === option.name
                        ? 'bg-blue-50 border-2 border-blue-600'
                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-lg border-2 border-gray-300"
                        style={{ backgroundColor: option.color }}
                      />
                      <span>{option.name}</span>
                    </div>
                    <span className="text-sm">
                      {option.price === 0 ? 'Included' : `+${formatPrice(option.price)}`}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'wheels' && (
              <div>
                <h3 className="mb-4">Wheel Option</h3>
                {wheelOptions.map((wheel) => (
                  <div
                    key={wheel.name}
                    onClick={() => setSelectedWheels(wheel)}
                    className={`flex items-center justify-between p-4 rounded-lg cursor-pointer mb-3 transition-all ${
                      selectedWheels.name === wheel.name
                        ? 'bg-blue-50 border-2 border-blue-600'
                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{wheel.image}</span>
                      <span>{wheel.name}</span>
                    </div>
                    <span className="text-sm">
                      {wheel.price === 0 ? 'Included' : `+${formatPrice(wheel.price)}`}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'addons' && (
              <div>
                <h3 className="mb-4">Premium Add-ons</h3>
                {addOns.map((addon) => (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddOn(addon.id)}
                    className={`flex items-center justify-between p-4 rounded-lg cursor-pointer mb-3 transition-all ${
                      selectedAddOns.has(addon.id)
                        ? 'bg-blue-50 border-2 border-blue-600'
                        : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{addon.icon}</span>
                      <span>{addon.name}</span>
                    </div>
                    <span className="text-sm">+{formatPrice(addon.price)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}