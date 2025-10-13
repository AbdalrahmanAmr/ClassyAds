import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import AdGrid from './components/AdGrid';
import AdDetail from './components/AdDetail';
import Footer from './components/Footer';
import { supabase, type Ad, type Category } from './lib/supabase';

function App() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAd, setSelectedAd] = useState<Ad | null>(null);

  useEffect(() => {
    loadCategories();
    loadAds();
  }, []);

  useEffect(() => {
    loadAds();
  }, [selectedCategory, searchQuery]);

  const loadCategories = async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name');

    if (error) {
      console.error('Error loading categories:', error);
    } else {
      setCategories(data || []);
    }
  };

  const loadAds = async () => {
    setLoading(true);

    let query = supabase
      .from('ads')
      .select(`
        *,
        category:categories(*),
        profile:profiles(*)
      `)
      .eq('status', 'active')
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false });

    if (selectedCategory) {
      const category = categories.find(c => c.slug === selectedCategory);
      if (category) {
        query = query.eq('category_id', category.id);
      }
    }

    if (searchQuery) {
      query = query.ilike('title', `%${searchQuery}%`);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error loading ads:', error);
    } else {
      setAds(data || []);
    }

    setLoading(false);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategorySelect = (slug: string) => {
    setSelectedCategory(slug);
  };

  const handleAdClick = (ad: Ad) => {
    setSelectedAd(ad);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <Navbar onSearch={handleSearch} />
      <Hero onSearch={handleSearch} onCategorySelect={handleCategorySelect} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            {selectedCategory
              ? `${categories.find(c => c.slug === selectedCategory)?.name || 'Category'} Ads`
              : 'Latest Ads'}
          </h2>
          <span className="text-gray-600">
            {loading ? 'Loading...' : `${ads.length} ads found`}
          </span>
        </div>

        <AdGrid ads={ads} loading={loading} onAdClick={handleAdClick} />
      </main>

      <Footer />

      {selectedAd && (
        <AdDetail ad={selectedAd} onClose={() => setSelectedAd(null)} />
      )}
    </div>
  );
}

export default App;
