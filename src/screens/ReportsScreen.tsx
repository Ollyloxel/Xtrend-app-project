import { ArrowLeft, MessageSquare, ChevronRight } from 'lucide-react';

interface ReportsScreenProps {
  onBack: () => void;
}

export default function ReportsScreen({ onBack }: ReportsScreenProps) {
  const reportItems = [
    {
      id: 'funds',
      label: 'Funds history',
    },
    {
      id: 'trades',
      label: 'Trades history',
    },
    {
      id: 'orders',
      label: 'Orders history',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      <div className="h-6 bg-black" />

      <div className="sticky top-6 bg-gray-900 z-10 px-4 py-4 flex items-center justify-between border-b border-gray-800">
        <button
          onClick={onBack}
          aria-label="Go back"
          className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold">Reports</h1>
        <button
          aria-label="Support"
          className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform"
        >
          <MessageSquare className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="px-4 py-6">
        <div className="space-y-3">
          {reportItems.map((item) => (
            <button
              key={item.id}
              className="w-full bg-gray-800 rounded-xl p-5 flex items-center justify-between active:scale-98 transition-transform"
            >
              <span className="text-lg font-semibold">{item.label}</span>
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
