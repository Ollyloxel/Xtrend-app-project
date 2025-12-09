import { Search, X, ChevronRight, Package, DollarSign, Bitcoin } from 'lucide-react';
import { useState } from 'react';
import CommoditiesScreen from './CommoditiesScreen';
import ForexScreen from './ForexScreen';
import CryptoScreen from './CryptoScreen';

type CategoryScreen = 'main' | 'commodities' | 'forex' | 'crypto';

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryScreen>('main');
  const [recentSearches, setRecentSearches] = useState([
    { id: 1, name: 'Gold', icon: '🥇', type: 'commodity' },
    { id: 2, name: 'AUD/USD - Mar 2026', icon: '🇦🇺', type: 'forex' },
    { id: 3, name: 'Bitcoin', icon: '₿', type: 'crypto' },
  ]);

  const categories = [
    {
      id: 'commodities' as CategoryScreen,
      name: 'Commodities',
      icon: Package,
      count: '90+',
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
    },
    {
      id: 'forex' as CategoryScreen,
      name: 'Forex',
      icon: DollarSign,
      count: '140+',
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      id: 'crypto' as CategoryScreen,
      name: 'Crypto',
      icon: Bitcoin,
      count: '570+',
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
  ];

  const removeSearch = (id: number) => {
    setRecentSearches(recentSearches.filter(search => search.id !== id));
  };

  const clearAllSearches = () => {
    setRecentSearches([]);
  };

  if (activeCategory === 'commodities') {
    return <CommoditiesScreen onBack={() => setActiveCategory('main')} />;
  }

  if (activeCategory === 'forex') {
    return <ForexScreen onBack={() => setActiveCategory('main')} />;
  }

  if (activeCategory === 'crypto') {
    return <CryptoScreen onBack={() => setActiveCategory('main')} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      <div className="h-6 bg-black" />

      <div className="bg-white px-4 py-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Search</h1>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-orange-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search all markets"
            className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-4 text-gray-900 placeholder-orange-400 outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      <div className="px-4 py-4">
        {recentSearches.length > 0 && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Recent search</h2>
              <button
                onClick={clearAllSearches}
                className="text-orange-500 font-semibold active:scale-95 transition-transform"
              >
                Clear all
              </button>
            </div>

            <div className="space-y-2 mb-6">
              {recentSearches.map((search) => (
                <div
                  key={search.id}
                  className="bg-white rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xl">
                      {search.icon}
                    </div>
                    <span className="text-base font-medium text-gray-900">{search.name}</span>
                  </div>
                  <button
                    onClick={() => removeSearch(search.id)}
                    className="text-gray-400 active:scale-95 transition-transform"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="space-y-2">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className="w-full bg-white rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${category.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${category.color}`} />
                  </div>
                  <div className="text-left">
                    <p className="text-base font-semibold text-gray-900">{category.name}</p>
                    <p className="text-xs text-gray-500">{category.count} markets</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
