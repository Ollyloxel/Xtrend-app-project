import { ArrowLeft, Search, Star } from 'lucide-react';
import { useState } from 'react';

interface CommoditiesScreenProps {
  onBack: () => void;
}

interface Commodity {
  id: string;
  name: string;
  symbol: string;
  price: string;
  change: number;
  changePercent: number;
  icon: string;
  isFavorite: boolean;
}

export default function CommoditiesScreen({ onBack }: CommoditiesScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [commodities, setCommodities] = useState<Commodity[]>([
    {
      id: '1',
      name: 'Gold',
      symbol: 'XAU/USD',
      price: '2,045.80',
      change: 15.20,
      changePercent: 0.75,
      icon: '🥇',
      isFavorite: true,
    },
    {
      id: '2',
      name: 'Silver',
      symbol: 'XAG/USD',
      price: '24.15',
      change: -0.35,
      changePercent: -1.43,
      icon: '🥈',
      isFavorite: false,
    },
    {
      id: '3',
      name: 'Crude Oil',
      symbol: 'WTI',
      price: '78.45',
      change: 2.10,
      changePercent: 2.75,
      icon: '🛢️',
      isFavorite: true,
    },
    {
      id: '4',
      name: 'Natural Gas',
      symbol: 'NG',
      price: '2.89',
      change: -0.12,
      changePercent: -3.99,
      icon: '🔥',
      isFavorite: false,
    },
    {
      id: '5',
      name: 'Copper',
      symbol: 'HG',
      price: '3.84',
      change: 0.08,
      changePercent: 2.13,
      icon: '🔶',
      isFavorite: false,
    },
    {
      id: '6',
      name: 'Platinum',
      symbol: 'XPT/USD',
      price: '912.30',
      change: -5.60,
      changePercent: -0.61,
      icon: '⚪',
      isFavorite: false,
    },
  ]);

  const toggleFavorite = (id: string) => {
    setCommodities(commodities.map(commodity =>
      commodity.id === id ? { ...commodity, isFavorite: !commodity.isFavorite } : commodity
    ));
  };

  const filteredCommodities = commodities.filter(commodity =>
    commodity.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    commodity.symbol.toLowerCase().includes(searchQuery.toLowerCase())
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
          <h1 className="text-2xl font-bold text-gray-900">Commodities</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search commodities"
            className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      <div className="px-4 py-4">
        <p className="text-sm text-gray-500 mb-4">90+ markets available</p>

        <div className="space-y-2">
          {filteredCommodities.map((commodity) => (
            <div
              key={commodity.id}
              className="bg-white rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-2xl">
                  {commodity.icon}
                </div>
                <div className="flex-1">
                  <p className="text-base font-semibold text-gray-900">{commodity.name}</p>
                  <p className="text-sm text-gray-500">{commodity.symbol}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-base font-semibold text-gray-900">${commodity.price}</p>
                  <p className={`text-sm font-medium ${
                    commodity.change >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {commodity.change >= 0 ? '+' : ''}{commodity.changePercent.toFixed(2)}%
                  </p>
                </div>
                <button
                  onClick={() => toggleFavorite(commodity.id)}
                  className="active:scale-95 transition-transform"
                >
                  <Star
                    className={`w-5 h-5 ${
                      commodity.isFavorite ? 'fill-orange-500 text-orange-500' : 'text-gray-300'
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
