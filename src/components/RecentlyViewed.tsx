import React from 'react';
import { getRecentlyViewed } from '../hooks/useRecentlyViewed';
import { sampleCars } from '../data/sampleCars';
import { CarCard } from './CarCard';

interface RecentlyViewedProps {
  currentCarId?: number;
}

export const RecentlyViewed: React.FC<RecentlyViewedProps> = ({ currentCarId }) => {
  const recentlyViewedIds = getRecentlyViewed();
  
  // Filter out current car
  const filteredIds = currentCarId 
    ? recentlyViewedIds.filter(id => id !== currentCarId)
    : recentlyViewedIds;
  
  const recentlyViewedCars = filteredIds
    .map((id) => sampleCars.find((car) => car.id === id))
    .filter(Boolean)
    .slice(0, 4);

  if (recentlyViewedCars.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="text-2xl mb-6">Recently Viewed</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {recentlyViewedCars.map((car) => (
          <CarCard key={car!.id} car={car!} />
        ))}
      </div>
    </div>
  );
};
