import { Search, PlusCircle, User, LogIn } from 'lucide-react';

type NavbarProps = {
  onSearch?: (query: string) => void;
};

export default function Navbar({ onSearch }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-pink-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent">
                ClassyAds
              </span>
            </div>
          </div>

          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for anything..."
                onChange={(e) => onSearch?.(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button className="hidden sm:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
              <PlusCircle className="w-5 h-5" />
              <span className="font-medium">Post Ad</span>
            </button>

            <button className="flex items-center space-x-2 px-4 py-2 border-2 border-pink-500 text-pink-500 rounded-full hover:bg-pink-50 transition-all duration-300">
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">Login</span>
            </button>

            <button className="flex items-center space-x-2 px-4 py-2 bg-white border-2 border-gray-200 text-gray-700 rounded-full hover:border-pink-500 hover:text-pink-500 transition-all duration-300">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline font-medium">Sign Up</span>
            </button>
          </div>
        </div>

        <div className="md:hidden pb-3">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for anything..."
              onChange={(e) => onSearch?.(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full border-2 border-gray-200 focus:border-pink-500 focus:outline-none transition-colors"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </div>
      </div>
    </nav>
  );
}
