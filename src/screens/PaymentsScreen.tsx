import { ArrowLeft, RefreshCw, MessageSquare, Info } from 'lucide-react';

interface PaymentsScreenProps {
  onBack: () => void;
}

export default function PaymentsScreen({ onBack }: PaymentsScreenProps) {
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
        <h1 className="text-xl font-bold">Payments</h1>
        <button
          aria-label="Support"
          className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform"
        >
          <MessageSquare className="w-5 h-5 text-white" />
        </button>
      </div>

      <div className="px-4 py-6">
        <div className="text-center mb-6">
          <p className="text-sm text-gray-400 mb-2">Available</p>
          <div className="flex items-center justify-center gap-3 mb-4">
            <h2 className="text-5xl font-bold">zł0</h2>
            <button
              aria-label="Refresh"
              className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform"
            >
              <RefreshCw className="w-5 h-5 text-orange-400" />
            </button>
          </div>
        </div>

        <div className="bg-gray-800 rounded-2xl p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-400">Equity</span>
            <span className="text-base font-semibold">zł0.00</span>
          </div>
          <div className="h-px bg-gray-700 mb-3" />
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-400">P&L</span>
            <span className="text-base font-semibold">zł0</span>
          </div>
          <div className="h-px bg-gray-700 mb-3" />
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">Margin</span>
              <Info className="w-4 h-4 text-gray-500" />
            </div>
            <span className="text-base font-semibold">zł0</span>
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl py-4 font-semibold text-lg active:scale-98 transition-transform shadow-lg mb-6">
          Deposit funds
        </button>

        <div className="bg-gray-800 rounded-2xl p-4">
          <p className="text-xs text-gray-400 leading-relaxed">
            Your funds are stored securely and are protected by our Investor compensation fund policy.
          </p>
          <div className="mt-4 flex items-center justify-end">
            <div className="text-right">
              <p className="text-xs text-gray-500 mb-1">AUDITED BY</p>
              <p className="text-sm font-semibold text-green-400">Deloitte.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
