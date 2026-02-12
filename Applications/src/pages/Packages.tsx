import { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { PackageCard } from '../components/UI/PackageCard';
import { usePackageStore } from '../store/packageStore';
import { Package } from '../types';
import { Filter, Search } from 'lucide-react';

const categoryTitles: Record<string, { title: string; description: string }> = {
  hotels: { title: 'Hotels & Resorts', description: 'Discover luxurious accommodations across Mauritius' },
  restaurants: { title: 'Restaurants', description: 'Experience the finest dining in Mauritius' },
  transfers: { title: 'Airport Transfers', description: 'Convenient and comfortable transportation' },
  excursions: { title: 'Excursions & Tours', description: 'Explore the wonders of Mauritius' },
  'sea-activities': { title: 'Sea Activities', description: 'Dive into unforgettable ocean adventures' },
};

const categoryMap: Record<string, Package['category']> = {
  hotels: 'hotel',
  restaurants: 'restaurant',
  transfers: 'transfer',
  excursions: 'excursion',
  'sea-activities': 'sea-activity',
};

export function Packages() {
  const { category } = useParams<{ category?: string }>();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  
  const packages = usePackageStore(state => state.packages);
  
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'rating'>('rating');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [showFilters, setShowFilters] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const filteredPackages = useMemo(() => {
    let result = packages.filter(p => p.available);

    // Filter by category
    if (category && categoryMap[category]) {
      result = result.filter(p => p.category === categoryMap[category]);
    }

    // Filter by search
    if (localSearch) {
      const search = localSearch.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search) ||
        p.location.toLowerCase().includes(search)
      );
    }

    // Filter by price range
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [packages, category, localSearch, priceRange, sortBy]);

  const pageInfo = category ? categoryTitles[category] : {
    title: 'All Packages',
    description: 'Browse our complete collection of tours, activities, and accommodations'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 to-teal-600 py-12">
        <div className="container mx-auto px-4 text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">{pageInfo?.title || 'Packages'}</h1>
          <p className="text-cyan-100">{pageInfo?.description}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search & Filters Bar */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Search packages..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >
              <Filter className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Min Price: ${priceRange[0]}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                    className="w-full accent-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Price: ${priceRange[1]}
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full accent-cyan-500"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => setPriceRange([0, 1000])}
                    className="px-4 py-2 text-cyan-600 hover:text-cyan-700 font-medium"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-800">{filteredPackages.length}</span> packages
          </p>
        </div>

        {/* Packages Grid */}
        {filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No packages found</h3>
            <p className="text-gray-600">Try adjusting your filters or search terms</p>
          </div>
        )}
      </div>
    </div>
  );
}
