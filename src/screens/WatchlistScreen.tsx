import { User, ChevronDown, Plus, SlidersHorizontal, Mail, ChevronDown as SortIcon } from 'lucide-react';
import { useState } from 'react';

interface WatchlistScreenProps {
  onOpenProfile: () => void;
}

interface Asset {
  id: string;
  name: string;
  pair: string;
  icon: string;
  iconBg: string;
  sellPrice: string;
  buyPrice: string;
  change: string;
  isPositive: boolean;
  chartData: number[];
}

const commoditiesData: Asset[] = [
  {
    id: '1',
    name: 'Gold',
    pair: 'XAU/USD',
    icon: 'AU',
    iconBg: '#F59E0B',
    sellPrice: '2,638.45',
    buyPrice: '2,640.50',
    change: '-12.30',
    isPositive: false,
    chartData: [50, 52, 48, 51, 49, 47, 46, 48, 50],
  },
  {
    id: '2',
    name: 'Silver',
    pair: 'XAG/USD',
    icon: 'AG',
    iconBg: '#9CA3AF',
    sellPrice: '30.82',
    buyPrice: '30.85',
    change: '+0.45',
    isPositive: true,
    chartData: [30, 32, 31, 33, 35, 34, 36, 37, 38],
  },
  {
    id: '3',
    name: 'Crude Oil',
    pair: 'WTI',
    icon: 'OIL',
    iconBg: '#1F2937',
    sellPrice: '68.23',
    buyPrice: '68.28',
    change: '-1.24',
    isPositive: false,
    chartData: [72, 71, 70, 69, 68, 67, 68, 69, 68],
  },
];

const forexData: Asset[] = [
  {
    id: '4',
    name: 'Euro / US Dollar',
    pair: 'EUR/USD',
    icon: 'EUR',
    iconBg: '#3B82F6',
    sellPrice: '1.0840',
    buyPrice: '1.0842',
    change: '+0.0023',
    isPositive: true,
    chartData: [50, 52, 51, 53, 54, 55, 53, 54, 55],
  },
  {
    id: '5',
    name: 'Pound / US Dollar',
    pair: 'GBP/USD',
    icon: 'GBP',
    iconBg: '#EF4444',
    sellPrice: '1.2632',
    buyPrice: '1.2634',
    change: '-0.0012',
    isPositive: false,
    chartData: [60, 58, 59, 57, 56, 55, 54, 55, 53],
  },
  {
    id: '6',
    name: 'US Dollar / Yen',
    pair: 'USD/JPY',
    icon: 'JPY',
    iconBg: '#DC2626',
    sellPrice: '149.80',
    buyPrice: '149.82',
    change: '+0.45',
    isPositive: true,
    chartData: [45, 46, 47, 48, 49, 50, 51, 52, 53],
  },
];

const cryptoData: Asset[] = [
  {
    id: '7',
    name: 'Bitcoin',
    pair: 'BTC/USD',
    icon: '₿',
    iconBg: '#F7931A',
    sellPrice: '91,450.00',
    buyPrice: '91,500.00',
    change: '-979.30',
    isPositive: false,
    chartData: [70, 68, 65, 63, 60, 58, 55, 53, 50],
  },
  {
    id: '8',
    name: 'Ethereum',
    pair: 'ETH/USD',
    icon: 'Ξ',
    iconBg: '#627EEA',
    sellPrice: '3,083.46',
    buyPrice: '3,085.21',
    change: '-11.90',
    isPositive: false,
    chartData: [60, 58, 56, 54, 52, 50, 48, 46, 45],
  },
  {
    id: '9',
    name: 'Ripple',
    pair: 'XRP/USD',
    icon: 'X',
    iconBg: '#23292F',
    sellPrice: '2.13192',
    buyPrice: '2.14260',
    change: '-0.06759',
    isPositive: false,
    chartData: [65, 63, 61, 59, 57, 55, 53, 51, 50],
  },
  {
    id: '10',
    name: 'Solana',
    pair: 'SOL/USD',
    icon: 'S',
    iconBg: '#14F195',
    sellPrice: '138.5129',
    buyPrice: '139.2072',
    change: '-0.8154',
    isPositive: false,
    chartData: [70, 68, 66, 64, 62, 60, 58, 56, 55],
  },
];

export default function WatchlistScreen({ onOpenProfile }: WatchlistScreenProps) {
  const [activeTab, setActiveTab] = useState<'Commodities' | 'Forex' | 'Crypto'>('Crypto');
  const [sortBy, setSortBy] = useState('Most traded');

  const getActiveData = () => {
    switch (activeTab) {
      case 'Commodities':
        return commoditiesData;
      case 'Forex':
        return forexData;
      case 'Crypto':
        return cryptoData;
      default:
        return cryptoData;
    }
  };

  const activeData = getActiveData();

  return (
    <div className="h-screen bg-gray-100 overflow-hidden flex flex-col">
      <div className="h-6 bg-black flex-shrink-0" />

      <div className="bg-gray-100 px-4 py-3 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenProfile}
              aria-label="Open profile"
              className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform"
            >
              <User className="w-4 h-4 text-white" />
            </button>
            <button className="flex items-center gap-1 active:scale-98 transition-transform">
              <ChevronDown className="w-3.5 h-3.5 text-gray-600" />
              <span className="text-lg font-bold text-gray-900">zł0.00</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              aria-label="Add"
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center active:scale-95 transition-transform shadow-sm"
            >
              <Plus className="w-4 h-4 text-gray-800" />
            </button>
            <button
              aria-label="Settings"
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center active:scale-95 transition-transform shadow-sm"
            >
              <SlidersHorizontal className="w-4 h-4 text-gray-800" />
            </button>
            <button
              aria-label="Messages"
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center active:scale-95 transition-transform shadow-sm"
            >
              <Mail className="w-4 h-4 text-gray-800" />
            </button>
          </div>
        </div>

        <div className="bg-gray-100 rounded-full p-1 flex gap-1 mb-3">
          <button
            onClick={() => setActiveTab('Commodities')}
            className={`flex-1 py-2 px-3 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'Commodities'
                ? 'bg-white text-gray-900 shadow-md'
                : 'text-gray-600'
            }`}
          >
            Commodities
          </button>
          <button
            onClick={() => setActiveTab('Forex')}
            className={`flex-1 py-2 px-3 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'Forex'
                ? 'bg-white text-gray-900 shadow-md'
                : 'text-gray-600'
            }`}
          >
            Forex
          </button>
          <button
            onClick={() => setActiveTab('Crypto')}
            className={`flex-1 py-2 px-3 rounded-full text-xs font-semibold transition-all ${
              activeTab === 'Crypto'
                ? 'bg-white text-gray-900 shadow-md'
                : 'text-gray-600'
            }`}
          >
            Crypto
          </button>
        </div>

        <button className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-full shadow-sm active:scale-98 transition-transform">
          <SortIcon className="w-3.5 h-3.5 text-gray-600" />
          <span className="text-xs font-medium text-gray-900">{sortBy}</span>
          <ChevronDown className="w-3.5 h-3.5 text-gray-600" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-20">
        <div className="space-y-2.5">
          {activeData.map((asset) => (
            <div
              key={asset.id}
              className="bg-white rounded-2xl p-3.5 shadow-sm"
            >
              <div className="flex items-start gap-2.5 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-base flex-shrink-0"
                  style={{ backgroundColor: asset.iconBg }}
                >
                  {asset.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 text-base mb-0.5">{asset.pair}</h3>
                  <p className="text-xs text-gray-600 truncate">{asset.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex-1">
                  <div className="bg-blue-50 rounded-xl px-2.5 py-1.5 mb-1.5">
                    <p className="text-sm font-bold text-gray-900">{asset.sellPrice}</p>
                  </div>
                  <button className="w-full py-1.5 rounded-full border-2 border-orange-200 text-orange-600 text-xs font-semibold active:scale-98 transition-transform">
                    Sell
                  </button>
                </div>

                <div className="flex-shrink-0 text-center px-1">
                  <div className="h-12 w-16 mb-1">
                    <svg
                      className="w-full h-full"
                      viewBox="0 0 100 60"
                      preserveAspectRatio="none"
                    >
                      <polyline
                        points={asset.chartData
                          .map((value, i) => {
                            const x = (i / (asset.chartData.length - 1)) * 100;
                            const y = 60 - ((value - 30) / 40) * 60;
                            return `${x},${y}`;
                          })
                          .join(' ')}
                        fill="none"
                        stroke={asset.isPositive ? '#3B82F6' : '#EF4444'}
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                  <p
                    className={`text-xs font-semibold ${
                      asset.isPositive ? 'text-blue-600' : 'text-red-500'
                    }`}
                  >
                    {asset.change}
                  </p>
                </div>

                <div className="flex-1">
                  <div className="bg-blue-50 rounded-xl px-2.5 py-1.5 mb-1.5">
                    <p className="text-sm font-bold text-gray-900">{asset.buyPrice}</p>
                  </div>
                  <button className="w-full py-1.5 rounded-full border-2 border-orange-200 text-orange-600 text-xs font-semibold active:scale-98 transition-transform">
                    Buy
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
