import React, { useState, useMemo, useEffect } from 'react';
import { CarCard } from '../components/CarCard';
import { useCart } from '../contexts/CartContext';
import { toast } from 'sonner@2.0.3';
import { SearchBar } from '../components/SearchBar';
import { FilterSidebar, FilterState } from '../components/FilterSidebar';
import { Button } from '../components/ui/button';
import { SlidersHorizontal, X } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

export function ShopEnhanced() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(true);
  const [sortBy, setSortBy] = useState('name-asc');
  const [allCars, setAllCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [10000, 200000],
    yearRange: [2015, 2025],
    brands: [],
    bodyTypes: [],
    fuelTypes: [],
    transmissions: [],
  });
  const { addToCart } = useCart();

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-35830eb0/cars`,
        {
          headers: { 'Authorization': `Bearer ${publicAnonKey}` }
        }
      );
      
      const data = await response.json();
      
      if (response.ok) {
        setAllCars(data.cars);
      }
    } catch (error) {
      console.error('Error fetching cars:', error);
      toast.error('Failed to load cars');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (car: any) => {
    addToCart(car, 1);
    toast.success(`${car.name} added to cart!`);
  };

  const handleClearFilters = () => {
    setFilters({
      priceRange: [10000, 200000],
      yearRange: [2015, 2025],
      brands: [],
      bodyTypes: [],
      fuelTypes: [],
      transmissions: [],
    });
    setSearchQuery('');
  };

  // Filter and search logic
  const filteredCars = useMemo(() => {
    let results = allCars.filter((car) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch =
          car.name?.toLowerCase().includes(query) ||
          car.brand?.toLowerCase().includes(query) ||
          car.bodyType?.toLowerCase().includes(query) ||
          car.fuelType?.toLowerCase().includes(query);
        if (!matchesSearch) return false;
      }

      // Price range
      if (car.price < filters.priceRange[0] || car.price > filters.priceRange[1]) {
        return false;
      }

      // Year range - check if year exists
      if (car.year) {
        if (car.year < filters.yearRange[0] || car.year > filters.yearRange[1]) {
          return false;
        }
      }

      // Brand filter
      if (filters.brands.length > 0 && !filters.brands.includes(car.brand)) {
        return false;
      }

      // Body type filter - check if bodyType exists
      if (filters.bodyTypes.length > 0 && car.bodyType && !filters.bodyTypes.includes(car.bodyType)) {
        return false;
      }

      // Fuel type filter - check if fuelType exists
      if (filters.fuelTypes.length > 0 && car.fuelType && !filters.fuelTypes.includes(car.fuelType)) {
        return false;
      }

      // Transmission filter - check if transmission exists
      if (filters.transmissions.length > 0 && car.transmission && !filters.transmissions.includes(car.transmission)) {
        return false;
      }

      return true;
    });

    // Sort results
    switch (sortBy) {
      case 'price-asc':
        results.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        results.sort((a, b) => b.price - a.price);
        break;
      case 'year-desc':
        results.sort((a, b) => (b.year || 0) - (a.year || 0));
        break;
      case 'year-asc':
        results.sort((a, b) => (a.year || 0) - (b.year || 0));
        break;
      case 'name-asc':
        results.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        results.sort((a, b) => b.name.localeCompare(a.name));
        break;
    }

    return results;
  }, [allCars, searchQuery, filters, sortBy]);

  const hasActiveFilters =
    searchQuery ||
    filters.brands.length > 0 ||
    filters.bodyTypes.length > 0 ||
    filters.fuelTypes.length > 0 ||
    filters.transmissions.length > 0 ||
    filters.priceRange[0] !== 10000 ||
    filters.priceRange[1] !== 200000 ||
    filters.yearRange[0] !== 2015 ||
    filters.yearRange[1] !== 2025;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl mb-2">Shop Vehicles</h1>
          <p className="text-gray-600">Browse our premium selection of cars</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by name, brand, or type..."
          />
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              {showFilters ? 'Hide' : 'Show'} Filters
            </Button>
            {hasActiveFilters && (
              <Button variant="ghost" onClick={handleClearFilters} className="flex items-center gap-2">
                <X className="w-4 h-4" />
                Clear All Filters
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                <SelectItem value="price-asc">Price (Low to High)</SelectItem>
                <SelectItem value="price-desc">Price (High to Low)</SelectItem>
                <SelectItem value="year-desc">Year (Newest First)</SelectItem>
                <SelectItem value="year-asc">Year (Oldest First)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          {showFilters && (
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-white rounded-lg shadow-md p-6">
                <FilterSidebar
                  filters={filters}
                  onFilterChange={setFilters}
                  onClearFilters={handleClearFilters}
                />
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div className={showFilters ? 'lg:col-span-3' : 'lg:col-span-4'}>
            <div className="mb-4 text-gray-600">
              {filteredCars.length} {filteredCars.length === 1 ? 'vehicle' : 'vehicles'} found
            </div>

            {filteredCars.length === 0 ? (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-600 mb-4">No vehicles found matching your criteria.</p>
                <Button onClick={handleClearFilters}>Clear Filters</Button>
              </div>
            ) : (
              <div
                className={`grid gap-6 ${
                  showFilters
                    ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
                    : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                }`}
              >
                {filteredCars.map((car) => (
                  <CarCard key={car.id} car={car} onAddToCart={() => handleAddToCart(car)} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}