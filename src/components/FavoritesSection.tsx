import { ChevronRight, Sparkles } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Favorite } from '../types';

interface FavoritesSectionProps {
  favorites: Record<string, Favorite[]>;
}

export default function FavoritesSection({ favorites }: FavoritesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('Commodities');
  const scrollRef = useRef<HTMLDivElement>(null);

  const categories = Object.keys(favorites);
  const activeFavorites = favorites[activeCategory];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
    }
  }, [activeCategory]);

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between px-5 mb-4">
        <h2 className="text-xl font-bold text-gray-900">Popular Trades</h2>
        <button className="flex items-center gap-1 text-gray-600 active:scale-95 transition-transform">
          <span className="text-sm">View All</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="px-5 mb-4">
        <div className="bg-gray-100 rounded-full p-1 flex gap-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-white text-gray-900 shadow-md'
                  : 'text-gray-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto px-5 pb-2 scrollbar-hide snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {activeFavorites.map((favorite) => (
          <div
            key={favorite.id}
            className="flex-shrink-0 w-56 bg-white rounded-3xl shadow-lg p-5 snap-start active:scale-98 transition-transform"
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold"
                style={{
                  backgroundColor:
                    favorite.icon === 'US'
                      ? '#3B82F6'
                      : favorite.icon === 'GS'
                      ? '#1F2937'
                      : '#374151',
                }}
              >
                {favorite.icon}
              </div>
              {favorite.badge && (
                <div className="text-purple-600">
                  <Sparkles className="w-5 h-5" />
                </div>
              )}
            </div>

            <div className="text-sm text-gray-600 mb-1">{favorite.name}</div>
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {favorite.price}
            </div>
            <div
              className={`text-sm font-medium mb-3 ${
                favorite.isPositive ? 'text-blue-600' : 'text-red-500'
              }`}
            >
              {favorite.change}
            </div>

            <div className="h-12 relative">
              <svg
                className="w-full h-full"
                viewBox="0 0 200 40"
                preserveAspectRatio="none"
              >
                <polyline
                  points={favorite.chartData
                    .map((value, i) => {
                      const x = (i / (favorite.chartData.length - 1)) * 200;
                      const y = 40 - ((value - 15) / 45) * 40;
                      return `${x},${y}`;
                    })
                    .join(' ')}
                  fill="none"
                  stroke={favorite.isPositive ? '#3B82F6' : '#EF4444'}
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </div>

            <div className="flex items-center justify-center mt-2">
              <Sparkles className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
