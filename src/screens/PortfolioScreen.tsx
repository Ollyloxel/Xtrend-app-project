import { User, PieChart, Mail, ChevronDown, Clock, TrendingUp, TrendingDown } from 'lucide-react';
import { useState } from 'react';

interface PortfolioScreenProps {
  onOpenProfile: () => void;
}

export default function PortfolioScreen({ onOpenProfile }: PortfolioScreenProps) {
  const [activeTab, setActiveTab] = useState<'trades' | 'orders' | 'alerts'>('trades');

  return (
    <div className="h-screen bg-gray-100 overflow-hidden flex flex-col">
      <div className="h-6 bg-black flex-shrink-0" />

      <div className="bg-gray-100 px-5 py-4 flex-shrink-0">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onOpenProfile}
              aria-label="Open profile"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform"
            >
              <User className="w-5 h-5 text-white" />
            </button>
            <button className="flex items-center gap-2 active:scale-98 transition-transform">
              <ChevronDown className="w-4 h-4 text-gray-600" />
              <span className="text-xl font-bold text-gray-900">zł0.00</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Open analytics"
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center active:scale-95 transition-transform shadow-sm"
            >
              <PieChart className="w-5 h-5 text-gray-800" />
            </button>
            <button
              aria-label="Open messages"
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center active:scale-95 transition-transform shadow-sm"
            >
              <Mail className="w-5 h-5 text-gray-800" />
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setActiveTab('trades')}
            className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'trades'
                ? 'bg-white text-gray-900 shadow-lg'
                : 'bg-transparent text-gray-500'
            }`}
          >
            Trades
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'orders'
                ? 'bg-white text-gray-900 shadow-lg'
                : 'bg-transparent text-gray-500'
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setActiveTab('alerts')}
            className={`flex-1 py-3 px-6 rounded-full text-sm font-semibold transition-all ${
              activeTab === 'alerts'
                ? 'bg-white text-gray-900 shadow-lg'
                : 'bg-transparent text-gray-500'
            }`}
          >
            Alerts
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-5 overflow-hidden">
        <div className="w-48 h-48 mb-8 relative">
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <circle
              cx="100"
              cy="100"
              r="70"
              fill="none"
              stroke="#E5E5E5"
              strokeWidth="12"
            />
            <g opacity="0.3">
              <rect x="85" y="55" width="30" height="40" rx="3" fill="#D1D5DB" />
              <rect x="70" y="75" width="12" height="8" rx="2" fill="#D1D5DB" />
              <rect x="118" y="75" width="12" height="8" rx="2" fill="#D1D5DB" />
              <rect x="75" y="85" width="50" height="3" rx="1.5" fill="#D1D5DB" />
              <rect x="80" y="92" width="40" height="3" rx="1.5" fill="#D1D5DB" />
              <rect x="85" y="99" width="30" height="3" rx="1.5" fill="#D1D5DB" />
              <circle cx="100" cy="130" r="35" fill="none" stroke="#D1D5DB" strokeWidth="3" />
              <circle cx="100" cy="130" r="28" fill="none" stroke="#D1D5DB" strokeWidth="2" />
              <path
                d="M100 130 L100 110 M100 130 L115 125"
                stroke="#D1D5DB"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">No open trades</h2>
        <p className="text-gray-500 text-center mb-12">
          Explore our markets for trading ideas
        </p>

        <div className="w-full max-w-md space-y-3">
          <button className="w-full flex items-center gap-3 px-6 py-4 bg-white rounded-full shadow-md active:scale-98 transition-transform">
            <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center">
              <Clock className="w-5 h-5 text-pink-600" />
            </div>
            <span className="font-semibold text-gray-900">Recently traded</span>
          </button>

          <button className="w-full flex items-center gap-3 px-6 py-4 bg-white rounded-full shadow-md active:scale-98 transition-transform">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <span className="font-semibold text-gray-900">Top risers</span>
          </button>

          <button className="w-full flex items-center gap-3 px-6 py-4 bg-white rounded-full shadow-md active:scale-98 transition-transform">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
            <span className="font-semibold text-gray-900">Top fallers</span>
          </button>

          <button className="w-full flex items-center justify-center px-6 py-4 bg-white rounded-full shadow-md active:scale-98 transition-transform">
            <span className="font-semibold text-gray-900">More</span>
          </button>
        </div>
      </div>
    </div>
  );
}
