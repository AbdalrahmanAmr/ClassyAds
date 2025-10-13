import { Car, Home, Smartphone, Briefcase, Wrench, PawPrint } from 'lucide-react';

type Category = {
  name: string;
  slug: string;
  icon: string;
};

type CategoryFilterProps = {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (slug: string) => void;
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Car,
  Home,
  Smartphone,
  Briefcase,
  Wrench,
  PawPrint,
};

export default function CategoryFilter({ categories, selectedCategory, onSelectCategory }: CategoryFilterProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Browse by Category</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => {
          const Icon = iconMap[category.icon] || Car;
          const isSelected = selectedCategory === category.slug;

          return (
            <button
              key={category.slug}
              onClick={() => onSelectCategory(category.slug)}
              className={`flex flex-col items-center p-4 rounded-xl transition-all duration-300 ${
                isSelected
                  ? 'bg-gradient-to-br from-pink-500 to-pink-600 text-white shadow-xl scale-105'
                  : 'bg-gray-50 text-gray-700 hover:bg-pink-50 hover:text-pink-500'
              }`}
            >
              <Icon className={`w-8 h-8 mb-2 ${isSelected ? 'text-white' : 'text-pink-500'}`} />
              <span className="text-sm font-medium text-center">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
