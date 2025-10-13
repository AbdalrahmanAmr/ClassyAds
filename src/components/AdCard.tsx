import { MapPin, Clock, Star } from 'lucide-react';
import type { Ad } from '../lib/supabase';

type AdCardProps = {
  ad: Ad;
  onClick?: () => void;
};

export default function AdCard({ ad, onClick }: AdCardProps) {
  const timeAgo = (date: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(date).getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  const imageUrl = ad.images && ad.images.length > 0
    ? ad.images[0]
    : 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=800';

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer group ${
        ad.is_featured ? 'ring-2 ring-pink-500' : ''
      }`}
    >
      {ad.is_featured && (
        <div className="absolute top-3 right-3 z-10 bg-gradient-to-r from-pink-500 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center space-x-1 shadow-lg">
          <Star className="w-3 h-3 fill-current" />
          <span>Featured</span>
        </div>
      )}

      <div className="relative h-48 overflow-hidden bg-gray-200">
        <img
          src={imageUrl}
          alt={ad.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-pink-500 transition-colors">
          {ad.title}
        </h3>

        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl font-bold text-pink-500">
            ${ad.price.toLocaleString()}
          </span>
          <span className="text-xs text-gray-500 flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{timeAgo(ad.created_at)}</span>
          </span>
        </div>

        <div className="flex items-center text-sm text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1 text-pink-500" />
          <span className="truncate">{ad.location}</span>
        </div>

        {ad.category && (
          <div className="inline-block px-3 py-1 bg-pink-50 text-pink-600 rounded-full text-xs font-medium">
            {ad.category.name}
          </div>
        )}

        <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          View Details
        </button>
      </div>
    </div>
  );
}
