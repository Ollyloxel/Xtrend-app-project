import { ChevronRight } from 'lucide-react';

interface PortfolioCardProps {
  onNavigate: () => void;
}

export default function PortfolioCard({ onNavigate }: PortfolioCardProps) {
  return (
    <button
      onClick={onNavigate}
      className="mx-5 bg-white rounded-3xl shadow-lg p-6 w-[calc(100%-2.5rem)] text-left active:scale-98 transition-transform"
    >
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-bold text-gray-900">Portfolio</h2>
        <ChevronRight className="w-5 h-5 text-gray-600" />
      </div>

      <div className="text-center py-8">
        <p className="text-gray-500">No open trades</p>
      </div>
    </button>
  );
}
