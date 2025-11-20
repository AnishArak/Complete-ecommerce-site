import React from 'react';
import { useComparison } from '../contexts/ComparisonContext';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { X, ArrowRight } from 'lucide-react';
import { sampleCars } from '../data/sampleCars';

export const ComparisonBar: React.FC = () => {
  const { comparison, removeFromComparison, clearComparison } = useComparison();
  const navigate = useNavigate();

  if (comparison.length === 0) return null;

  const comparisonCars = sampleCars.filter((car) => comparison.includes(car.id));

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-1 overflow-x-auto">
            <span className="text-sm shrink-0">
              Compare ({comparison.length}/4)
            </span>
            {comparisonCars.map((car) => (
              <div
                key={car.id}
                className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-lg shrink-0"
              >
                <span className="text-sm">{car.name}</span>
                <button
                  onClick={() => removeFromComparison(car.id)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button variant="outline" size="sm" onClick={clearComparison}>
              Clear All
            </Button>
            <Button
              size="sm"
              onClick={() => navigate('/compare')}
              disabled={comparison.length < 2}
            >
              Compare Now
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
