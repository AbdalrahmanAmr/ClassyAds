import { Search } from 'lucide-react';

type HeroProps = {
  onSearch?: (query: string) => void;
  onCategorySelect?: (slug: string) => void;
};

const categories = [
  { name: 'All Categories', slug: '' },
  { name: 'Cars', slug: 'cars' },
  { name: 'Real Estate', slug: 'real-estate' },
  { name: 'Electronics', slug: 'electronics' },
  { name: 'Jobs', slug: 'jobs' },
  { name: 'Services', slug: 'services' },
  { name: 'Pets', slug: 'pets' },
];

export default function Hero({ onSearch, onCategorySelect }: HeroProps) {
  return (
    <div className="relative bg-gradient-to-br from-pink-50 via-white to-pink-50 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-100/20 to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Find Anything You
            <span className="block bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
              Need Today
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Browse thousands of classified ads from your local community. Buy, sell, and discover amazing deals.
          </p>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="What are you looking for?"
                    onChange={(e) => onSearch?.(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors text-lg"
                  />
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
                </div>
                <button className="px-8 py-4 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-xl font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  Search
                </button>
              </div>

              <div className="mt-6">
                <div className="flex flex-wrap gap-2 justify-center">
                  {categories.map((category) => (
                    <button
                      key={category.slug}
                      onClick={() => onCategorySelect?.(category.slug)}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-pink-500 hover:text-white transition-all duration-300 text-sm font-medium"
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-500 mb-2">10K+</div>
              <div className="text-gray-600">Active Ads</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-500 mb-2">5K+</div>
              <div className="text-gray-600">Happy Users</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-500 mb-2">50+</div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-pink-500 mb-2">100%</div>
              <div className="text-gray-600">Secure</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}
