import React from 'react';
import { Wrench, Clock } from 'lucide-react';
import { useCurrency } from '../contexts/CurrencyContext';

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedTime: string;
}

interface ServiceCardProps {
  service: Service;
  onBook: () => void;
}

export function ServiceCard({ service, onBook }: ServiceCardProps) {
  const { formatPrice, getCurrencyIcon } = useCurrency();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-start gap-4">
        <div className="p-3 bg-blue-100 rounded-lg">
          <Wrench className="w-6 h-6 text-blue-600" />
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl mb-2">{service.name}</h3>
          <p className="text-gray-600 mb-4">{service.description}</p>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2 text-gray-500">
              <Clock className="w-4 h-4" />
              <span className="text-sm">{service.estimatedTime}</span>
            </div>
            <div className="flex items-center gap-1 text-2xl text-blue-600">
              {getCurrencyIcon()}
              <span>{formatPrice(service.price).replace(/[$₹]/g, '')}</span>
            </div>
          </div>
          
          <button
            onClick={onBook}
            className="w-full px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-md transition"
          >
            Book Service
          </button>
        </div>
      </div>
    </div>
  );
}
