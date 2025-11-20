import React, { createContext, useContext, useState, ReactNode } from 'react';
import { DollarSign, IndianRupee } from 'lucide-react';

export type Currency = 'USD' | 'INR';

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
  formatPrice: (priceUSD: number) => string;
  getCurrencySymbol: () => string;
  getCurrencyIcon: () => React.ReactNode;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

// Approximate conversion rate (1 USD = 83 INR)
const USD_TO_INR_RATE = 83;

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('USD');

  const formatPrice = (priceUSD: number): string => {
    if (currency === 'USD') {
      return `$${priceUSD.toLocaleString('en-US')}`;
    } else {
      const priceINR = Math.round(priceUSD * USD_TO_INR_RATE);
      return `₹${priceINR.toLocaleString('en-IN')}`;
    }
  };

  const getCurrencySymbol = (): string => {
    return currency === 'USD' ? '$' : '₹';
  };

  const getCurrencyIcon = (): React.ReactNode => {
    return currency === 'USD' 
      ? <DollarSign className="w-4 h-4" />
      : <IndianRupee className="w-4 h-4" />;
  };

  return (
    <CurrencyContext.Provider 
      value={{ 
        currency, 
        setCurrency, 
        formatPrice, 
        getCurrencySymbol,
        getCurrencyIcon
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}
