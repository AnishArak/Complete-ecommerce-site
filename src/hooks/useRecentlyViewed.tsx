import { useEffect } from 'react';

const MAX_RECENTLY_VIEWED = 10;

export const useRecentlyViewed = (carId: number | null) => {
  useEffect(() => {
    if (carId === null) return;

    const stored = localStorage.getItem('carzone_recently_viewed');
    let recentlyViewed: number[] = stored ? JSON.parse(stored) : [];

    // Remove if already exists
    recentlyViewed = recentlyViewed.filter((id) => id !== carId);

    // Add to the beginning
    recentlyViewed.unshift(carId);

    // Keep only the last MAX_RECENTLY_VIEWED items
    if (recentlyViewed.length > MAX_RECENTLY_VIEWED) {
      recentlyViewed = recentlyViewed.slice(0, MAX_RECENTLY_VIEWED);
    }

    localStorage.setItem('carzone_recently_viewed', JSON.stringify(recentlyViewed));
  }, [carId]);
};

export const getRecentlyViewed = (): number[] => {
  const stored = localStorage.getItem('carzone_recently_viewed');
  return stored ? JSON.parse(stored) : [];
};
