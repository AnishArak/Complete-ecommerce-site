import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { useCurrency } from '../contexts/CurrencyContext';
import { Input } from './ui/input';

interface FinancingCalculatorProps {
  carPrice: number;
}

export const FinancingCalculator: React.FC<FinancingCalculatorProps> = ({ carPrice }) => {
  const { currency, formatPrice } = useCurrency();
  
  // Convert price based on currency (1 USD = 83 INR)
  const USD_TO_INR_RATE = 83;
  const convertedPrice = currency === 'USD' ? carPrice : Math.round(carPrice * USD_TO_INR_RATE);

  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(5.5);
  const [loanTerm, setLoanTerm] = useState(60); // months

  const downPayment = (convertedPrice * downPaymentPercent) / 100;
  const loanAmount = convertedPrice - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const monthlyPayment =
    monthlyRate === 0
      ? loanAmount / loanTerm
      : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTerm)) /
        (Math.pow(1 + monthlyRate, loanTerm) - 1);
  const totalPayment = monthlyPayment * loanTerm + downPayment;
  const totalInterest = totalPayment - convertedPrice;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Financing Calculator</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Down Payment */}
        <div className="space-y-3">
          <div className="flex justify-between">
            <Label>Down Payment</Label>
            <span className="text-sm">
              {downPaymentPercent}% ({formatPrice(downPayment)})
            </span>
          </div>
          <Slider
            min={0}
            max={50}
            step={5}
            value={[downPaymentPercent]}
            onValueChange={(value) => setDownPaymentPercent(value[0])}
          />
        </div>

        {/* Interest Rate */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <Label htmlFor="interest-rate">Interest Rate (%)</Label>
            <Input
              id="interest-rate"
              type="number"
              min="0"
              max="20"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(parseFloat(e.target.value) || 0)}
              className="w-20 text-right"
            />
          </div>
        </div>

        {/* Loan Term */}
        <div className="space-y-3">
          <div className="flex justify-between">
            <Label>Loan Term</Label>
            <span className="text-sm">{loanTerm} months ({(loanTerm / 12).toFixed(1)} years)</span>
          </div>
          <Slider
            min={12}
            max={84}
            step={12}
            value={[loanTerm]}
            onValueChange={(value) => setLoanTerm(value[0])}
          />
        </div>

        {/* Results */}
        <div className="pt-4 border-t space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Loan Amount:</span>
            <span>{formatPrice(loanAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Monthly Payment:</span>
            <span className="text-lg text-blue-600">{formatPrice(monthlyPayment)}/mo</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Total Interest:</span>
            <span>{formatPrice(totalInterest)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Total Cost:</span>
            <span>{formatPrice(totalPayment)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};