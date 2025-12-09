import { ArrowLeft, Search, Star } from 'lucide-react';
import { useState } from 'react';

interface CryptoScreenProps {
  onBack: () => void;
}

interface Crypto {
  id: string;
  name: string;
  symbol: string;
  price: string;
  change: number;
  changePercent: number;
  icon: string;
  isFavorite: boolean;
}

export default function CryptoScreen({ onBack }: CryptoScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [cryptos, setCryptos] = useState<Crypto[]>([
    {
      id: '1',
      name: 'Bitcoin',
      symbol: 'BTC/USD',
      price: '43,582.45',
      change: 1245.30,
      changePercent: 2.94,
      icon: '₿',
      isFavorite: true,
    },
    {
      id: '2',
      name: 'Ethereum',
      symbol: 'ETH/USD',
      price: '2,284.67',
      change: -52.15,
      changePercent: -2.23,
      icon: 'Ξ',
      isFavorite: true,
    },
    {
      id: '3',
      name: 'Ripple',
      symbol: 'XRP/USD',
      price: '0.5847',
      change: 0.0234,
      changePercent: 4.17,
      icon: '✕',
      isFavorite: false,
    },
    {
      id: '4',
      name: 'Cardano',
      symbol: 'ADA/USD',
      price: '0.4521',
      change: -0.0145,
      changePercent: -3.11,
      icon: '₳',
      isFavorite: false,
    },
    {
      id: '5',
      name: 'Solana',
      symbol: 'SOL/USD',
      price: '98.23',
      change: 5.67,
      changePercent: 6.13,
      icon: '◎',
      isFavorite: true,
    },
    {
      id: '6',
      name: 'Polkadot',
      symbol: 'DOT/USD',
      price: '6.84',
      change: -0.23,
      changePercent: -3.25,
      icon: '●',
      isFavorite: false,
    },
    {
      id: '7',
      name: 'Dogecoin',
      symbol: 'DOGE/USD',
      price: '0.0823',
      change: 0.0034,
      changePercent: 4.31,
      icon: 'Ð',
      isFavorite: false,
    },
    {
      id: '8',
      name: 'Avalanche',
      symbol: 'AVAX/USD',
      price: '34.56',
      change: 1.89,
      changePercent: 5.79,
      icon: '▲',
      isFavorite: false,
    },
    {
      id: '9',
      name: 'Polygon',
      symbol: 'MATIC/USD',
      price: '0.8234',
      change: -0.0456,
      changePercent: -5.25,
      icon: '⬡',
      isFavorite: false,
    },
    {
      id: '10',
      name: 'Chainlink',
      symbol: 'LINK/USD',
      price: '14.67',
      change: 0.89,
      changePercent: 6.46,
      icon: '⬢',
      isFavorite: false,
    },
  ]);

  const toggleFavorite = (id: string) => {
    setCryptos(cryptos.map(crypto =>
      crypto.id === id ? { ...crypto, isFavorite: !crypto.isFavorite } : crypto
    ));
  };

  const filteredCryptos = cryptos.filter(crypto =>
    crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase())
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
          <h1 className="text-2xl font-bold text-gray-900">Crypto</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cryptocurrencies"
            className="w-full bg-gray-100 rounded-xl pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
      </div>

      <div className="px-4 py-4">
        <p className="text-sm text-gray-500 mb-4">570+ markets available</p>

        <div className="space-y-2">
          {filteredCryptos.map((crypto) => (
            <div
              key={crypto.id}
              className="bg-white rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-2xl font-bold text-white">
                  {crypto.icon}
                </div>
                <div className="flex-1">
                  <p className="text-base font-semibold text-gray-900">{crypto.name}</p>
                  <p className="text-sm text-gray-500">{crypto.symbol}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-base font-semibold text-gray-900">${crypto.price}</p>
                  <p className={`text-sm font-medium ${
                    crypto.change >= 0 ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {crypto.change >= 0 ? '+' : ''}{crypto.changePercent.toFixed(2)}%
                  </p>
                </div>
                <button
                  onClick={() => toggleFavorite(crypto.id)}
                  className="active:scale-95 transition-transform"
                >
                  <Star
                    className={`w-5 h-5 ${
                      crypto.isFavorite ? 'fill-orange-500 text-orange-500' : 'text-gray-300'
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
