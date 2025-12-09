import { ChevronDown } from 'lucide-react';
import { Currency } from '../types';

interface GreetingSectionProps {
  userName: string;
  selectedCurrency: Currency;
  balance: string;
  margin: string;
}

export default function GreetingSection({
  userName,
  selectedCurrency,
  balance,
  margin,
}: GreetingSectionProps) {
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="px-5 py-6 bg-gray-100">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">
        {getGreeting()}, {userName}!
      </h1>

      <button className="flex items-center gap-2 mb-3 active:scale-98 transition-transform">
        <span className="text-gray-600 font-medium">
          {selectedCurrency.code} ({selectedCurrency.type})
        </span>
        <ChevronDown className="w-4 h-4 text-gray-600" />
      </button>

      <div className="text-5xl font-bold text-gray-900 mb-2">
        {selectedCurrency.symbol}{balance}
      </div>

      <div className="text-gray-500">
        Margin: {selectedCurrency.symbol}{margin}
      </div>
    </div>
  );
}
