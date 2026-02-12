import { Link } from 'react-router-dom';
import { Star, MapPin, Clock } from 'lucide-react';
import { Package } from '../../types';

interface PackageCardProps {
  pkg: Package;
}

export function PackageCard({ pkg }: PackageCardProps) {
  const categoryColors = {
    hotel: 'bg-blue-100 text-blue-700',
    restaurant: 'bg-orange-100 text-orange-700',
    transfer: 'bg-purple-100 text-purple-700',
    excursion: 'bg-green-100 text-green-700',
    'sea-activity': 'bg-cyan-100 text-cyan-700'
  };

  const categoryLabels = {
    hotel: 'Hotel',
    restaurant: 'Restaurant',
    transfer: 'Transfer',
    excursion: 'Excursion',
    'sea-activity': 'Sea Activity'
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Category Badge */}
        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[pkg.category]}`}>
          {categoryLabels[pkg.category]}
        </span>

        {/* Rating */}
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          <span className="text-sm font-semibold">{pkg.rating}</span>
        </div>

        {/* Price */}
        <div className="absolute bottom-3 right-3 bg-gradient-to-r from-cyan-500 to-teal-600 text-white px-3 py-1 rounded-lg">
          <span className="text-lg font-bold">${pkg.price}</span>
          <span className="text-xs opacity-80">/{pkg.duration}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1">{pkg.name}</h3>
        
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {pkg.location}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {pkg.duration}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{pkg.description}</p>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {pkg.features.slice(0, 3).map((feature, index) => (
            <span key={index} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
              {feature}
            </span>
          ))}
          {pkg.features.length > 3 && (
            <span className="text-xs text-cyan-600 font-medium">+{pkg.features.length - 3} more</span>
          )}
        </div>

        <Link
          to={`/package/${pkg.id}`}
          className="block w-full text-center py-2 bg-gradient-to-r from-cyan-500 to-teal-600 text-white rounded-lg hover:from-cyan-600 hover:to-teal-700 transition font-semibold"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
