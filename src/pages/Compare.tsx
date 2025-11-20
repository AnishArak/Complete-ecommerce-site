import React from 'react';
import { useComparison } from '../contexts/ComparisonContext';
import { sampleCars } from '../data/sampleCars';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { useCurrency } from '../contexts/CurrencyContext';
import { useNavigate } from 'react-router-dom';
import { X, ArrowLeft, Check, Minus } from 'lucide-react';

export const Compare: React.FC = () => {
  const { comparison, removeFromComparison, clearComparison } = useComparison();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();

  const comparisonCars = sampleCars.filter((car) => comparison.includes(car.id));

  if (comparisonCars.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center py-16">
            <h1 className="text-3xl mb-4">Car Comparison</h1>
            <p className="text-gray-600 mb-6">
              No cars selected for comparison. Add cars from the shop to compare them.
            </p>
            <Button onClick={() => navigate('/shop')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Go to Shop
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const specs = [
    { label: 'Price', key: 'price', format: (val: any) => formatPrice(val) },
    { label: 'Year', key: 'year' },
    { label: 'Brand', key: 'brand' },
    { label: 'Mileage', key: 'mileage', format: (val: any) => `${val.toLocaleString()} miles` },
    { label: 'Transmission', key: 'transmission' },
    { label: 'Fuel Type', key: 'fuelType' },
    { label: 'Body Type', key: 'bodyType' },
    { label: 'Engine', key: 'engine' },
    { label: 'Horsepower', key: 'horsepower', format: (val: any) => `${val} hp` },
    { label: '0-60 mph', key: 'acceleration', format: (val: any) => `${val}s` },
    { label: 'Top Speed', key: 'topSpeed', format: (val: any) => `${val} mph` },
    { label: 'MPG (City)', key: 'mpgCity', format: (val: any) => val === 0 ? 'N/A (Electric)' : `${val} mpg` },
    { label: 'MPG (Highway)', key: 'mpgHighway', format: (val: any) => val === 0 ? 'N/A (Electric)' : `${val} mpg` },
    { label: 'Seating', key: 'seating', format: (val: any) => `${val} seats` },
    { label: 'Condition', key: 'condition' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/shop')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Shop
            </Button>
            <h1 className="text-3xl">Compare Cars</h1>
          </div>
          <Button variant="outline" onClick={clearComparison}>
            Clear All
          </Button>
        </div>

        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            <div className="grid gap-4" style={{ gridTemplateColumns: `200px repeat(${comparisonCars.length}, 1fr)` }}>
              {/* Header Row */}
              <div></div>
              {comparisonCars.map((car) => (
                <Card key={car.id}>
                  <CardContent className="p-4">
                    <div className="relative">
                      <button
                        onClick={() => removeFromComparison(car.id)}
                        className="absolute top-0 right-0 p-1 bg-white rounded-full shadow-md hover:bg-gray-100"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-40 object-cover rounded-lg mb-4"
                      />
                      <h3 className="text-lg mb-1">{car.name}</h3>
                      <p className="text-blue-600 mb-4">{formatPrice(car.price)}</p>
                      <Button
                        className="w-full"
                        size="sm"
                        onClick={() => navigate(`/car/${car.id}`)}
                      >
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Specification Rows */}
              {specs.map((spec) => (
                <React.Fragment key={spec.key}>
                  <div className="flex items-center py-3 px-4 bg-gray-100 rounded-lg">
                    <span className="font-medium">{spec.label}</span>
                  </div>
                  {comparisonCars.map((car) => {
                    const value = (car as any)[spec.key];
                    const displayValue = spec.format ? spec.format(value) : value;
                    return (
                      <div
                        key={car.id}
                        className="flex items-center justify-center py-3 px-4 bg-white rounded-lg border"
                      >
                        <span className="text-center">{displayValue || '-'}</span>
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}

              {/* Features Comparison */}
              <div className="flex items-center py-3 px-4 bg-gray-100 rounded-lg">
                <span className="font-medium">All-Wheel Drive</span>
              </div>
              {comparisonCars.map((car) => (
                <div
                  key={car.id}
                  className="flex items-center justify-center py-3 px-4 bg-white rounded-lg border"
                >
                  {car.transmission === 'AWD' ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <Minus className="w-5 h-5 text-gray-300" />
                  )}
                </div>
              ))}

              <div className="flex items-center py-3 px-4 bg-gray-100 rounded-lg">
                <span className="font-medium">Warranty</span>
              </div>
              {comparisonCars.map((car) => (
                <div
                  key={car.id}
                  className="flex items-center justify-center py-3 px-4 bg-white rounded-lg border"
                >
                  {car.condition === 'New' ? (
                    <span className="text-center">3 Years / 36,000 miles</span>
                  ) : (
                    <span className="text-center">As-Is</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
