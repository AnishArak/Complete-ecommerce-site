import React, { createContext, useContext, useState, useEffect } from 'react';

interface ComparisonContextType {
  comparison: number[];
  addToComparison: (carId: number) => boolean;
  removeFromComparison: (carId: number) => void;
  isInComparison: (carId: number) => boolean;
  clearComparison: () => void;
  maxComparison: number;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export const ComparisonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const maxComparison = 4;
  const [comparison, setComparison] = useState<number[]>(() => {
    const saved = localStorage.getItem('carzone_comparison');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('carzone_comparison', JSON.stringify(comparison));
  }, [comparison]);

  const addToComparison = (carId: number): boolean => {
    if (comparison.includes(carId)) {
      return true;
    }
    if (comparison.length >= maxComparison) {
      return false;
    }
    setComparison((prev) => [...prev, carId]);
    return true;
  };

  const removeFromComparison = (carId: number) => {
    setComparison((prev) => prev.filter((id) => id !== carId));
  };

  const isInComparison = (carId: number) => {
    return comparison.includes(carId);
  };

  const clearComparison = () => {
    setComparison([]);
  };

  return (
    <ComparisonContext.Provider
      value={{
        comparison,
        addToComparison,
        removeFromComparison,
        isInComparison,
        clearComparison,
        maxComparison,
      }}
    >
      {children}
    </ComparisonContext.Provider>
  );
};

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (context === undefined) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
};
