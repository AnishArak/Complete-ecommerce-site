import React from 'react';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import { X } from 'lucide-react';

export interface FilterState {
  priceRange: [number, number];
  yearRange: [number, number];
  brands: string[];
  bodyTypes: string[];
  fuelTypes: string[];
  transmissions: string[];
}

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClearFilters: () => void;
  className?: string;
}

const BRANDS = ['Toyota', 'Tesla', 'Ford', 'BMW', 'Mercedes-Benz', 'Porsche', 'Audi', 'Chevrolet', 'Honda', 'Lamborghini'];
const BODY_TYPES = ['Sedan', 'SUV', 'Sports', 'Truck', 'Coupe', 'Convertible'];
const FUEL_TYPES = ['Electric', 'Gas', 'Hybrid', 'Diesel'];
const TRANSMISSIONS = ['Automatic', 'Manual'];

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFilterChange,
  onClearFilters,
  className = '',
}) => {
  const updateFilter = (key: keyof FilterState, value: any) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const toggleArrayFilter = (key: keyof FilterState, value: string) => {
    const current = filters[key] as string[];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    updateFilter(key, updated);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onClearFilters}>
          <X className="w-4 h-4 mr-1" />
          Clear All
        </Button>
      </div>

      {/* Price Range */}
      <div className="space-y-3">
        <Label>Price Range</Label>
        <div className="px-2">
          <Slider
            min={10000}
            max={200000}
            step={5000}
            value={filters.priceRange}
            onValueChange={(value) => updateFilter('priceRange', value as [number, number])}
          />
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>${filters.priceRange[0].toLocaleString()}</span>
          <span>${filters.priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      {/* Year Range */}
      <div className="space-y-3">
        <Label>Year Range</Label>
        <div className="px-2">
          <Slider
            min={2015}
            max={2025}
            step={1}
            value={filters.yearRange}
            onValueChange={(value) => updateFilter('yearRange', value as [number, number])}
          />
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>{filters.yearRange[0]}</span>
          <span>{filters.yearRange[1]}</span>
        </div>
      </div>

      {/* Brands */}
      <div className="space-y-3">
        <Label>Brands</Label>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {BRANDS.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={filters.brands.includes(brand)}
                onCheckedChange={() => toggleArrayFilter('brands', brand)}
              />
              <label
                htmlFor={`brand-${brand}`}
                className="text-sm cursor-pointer"
              >
                {brand}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Body Type */}
      <div className="space-y-3">
        <Label>Body Type</Label>
        <div className="space-y-2">
          {BODY_TYPES.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`body-${type}`}
                checked={filters.bodyTypes.includes(type)}
                onCheckedChange={() => toggleArrayFilter('bodyTypes', type)}
              />
              <label
                htmlFor={`body-${type}`}
                className="text-sm cursor-pointer"
              >
                {type}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Fuel Type */}
      <div className="space-y-3">
        <Label>Fuel Type</Label>
        <div className="space-y-2">
          {FUEL_TYPES.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`fuel-${type}`}
                checked={filters.fuelTypes.includes(type)}
                onCheckedChange={() => toggleArrayFilter('fuelTypes', type)}
              />
              <label
                htmlFor={`fuel-${type}`}
                className="text-sm cursor-pointer"
              >
                {type}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div className="space-y-3">
        <Label>Transmission</Label>
        <div className="space-y-2">
          {TRANSMISSIONS.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`trans-${type}`}
                checked={filters.transmissions.includes(type)}
                onCheckedChange={() => toggleArrayFilter('transmissions', type)}
              />
              <label
                htmlFor={`trans-${type}`}
                className="text-sm cursor-pointer"
              >
                {type}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
