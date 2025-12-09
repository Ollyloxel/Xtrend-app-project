import { ArrowLeft, Search, Star } from 'lucide-react';
import { useState } from 'react';

interface ForexScreenProps {
  onBack: () => void;
}

interface ForexPair {
  id: string;
  name: string;
  symbol: string;
  price: string;
  change: number;
  changePercent: number;
  flag1: string;
  flag2: string;
  isFavorite: boolean;
}

export default function ForexScreen({ onBack }: ForexScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [forexPairs, setForexPairs] = useState<ForexPair[]>([
    {
      id: '1',
      name: 'Euro / US Dollar',
      symbol: 'EUR/USD',
      price: '1.0895',
      change: 0.0012,
      changePercent: 0.11,
      flag1: '🇪🇺',
      flag2: '🇺🇸',
      isFavorite: true,
    },
    {
      id: '2',
      name: 'British Pound / US Dollar',
      symbol: 'GBP/USD',
      price: '1.2734',
      change: -0.0023,
      changePercent: -0.18,
      flag1: '🇬🇧',
      flag2: '🇺🇸',
      isFavorite: false,
    },
    {
      id: '3',
      name: 'US Dollar / Japanese Yen',
      symbol: 'USD/JPY',
      price: '148.52',
      change: 0.85,
      changePercent: 0.58,
      flag1: '🇺🇸',
      flag2: '🇯🇵',
      isFavorite: true,
    },
    {
      id: '4',
      name: 'Australian Dollar / US Dollar',
      symbol: 'AUD/USD',
      price: '0.6589',
      change: -0.0015,
      changePercent: -0.23,
      flag1: '🇦🇺',
      flag2: '🇺🇸',
      isFavorite: true,
    },
    {
      id: '5',
      name: 'US Dollar / Canadian Dollar',
      symbol: 'USD/CAD',
      price: '1.3542',
      change: 0.0028,
      changePercent: 0.21,
      flag1: '🇺🇸',
      flag2: '🇨🇦',
      isFavorite: false,
    },
    {
      id: '6',
      name: 'New Zealand Dollar / US Dollar',
      symbol: 'NZD/USD',
      price: '0.6128',
      change: -0.0032,
      changePercent: -0.52,
      flag1: '🇳🇿',
      flag2: '🇺🇸',
      isFavorite: false,
    },
    {
      id: '7',
      name: 'US Dollar / Swiss Franc',
      symbol: 'USD/CHF',
      price: '0.8745',
      change: 0.0019,
      changePercent: 0.22,
      flag1: '🇺🇸',
      flag2: '🇨🇭',
      isFavorite: false,
    },
  ]);

  const toggleFavorite = (id: string) => {
    setForexPairs(forexPairs.map(pair =>
      pair.id === id ? { ...pair, isFavorite: !pair.isFavorite } : pair
    ));
  };

  const filteredForexPairs = forexPairs.filter(pair =>
    pair.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    pair.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 pb-20">
      <div className="h-6 bg-black" />

      <div className="bg-white px-4 py-4 border-b border-gray-200">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center active:scale-95 transition-transform"
          >
            <ArrowLeft className="w-5 h-5 text-gray-900" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Forex</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search forex pairs"
            className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      <div className="px-4 py-4">
        <p className="text-sm text-gray-500 mb-4">140+ markets available</p>

        <div className="space-y-2">
          {filteredForexPairs.map((pair) => (
            <div
              key={pair.id}
              className="bg-white rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl relative">
                  <span className="absolute left-1">{pair.flag1}</span>
                  <span className="absolute right-1">{pair.flag2}</span>
                </div>
                <div className="flex-1">
                  <p className="text-base font-semibold text-gray-900">{pair.symbol}</p>
                  <p className="text-xs text-gray-500 line-clamp-1">{pair.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-base font-semibold text-gray-900">{pair.price}</p>
                  <p className={`text-sm font-medium ${
                    pair.change >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {pair.change >= 0 ? '+' : ''}{pair.changePercent.toFixed(2)}%
                  </p>
                </div>
                <button
                  onClick={() => toggleFavorite(pair.id)}
                  className="active:scale-95 transition-transform"
                >
                  <Star
                    className={`w-5 h-5 ${
                      pair.isFavorite ? 'fill-orange-500 text-orange-500' : 'text-gray-300'
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
