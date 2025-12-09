import { ArrowLeft } from 'lucide-react';

interface PersonalDetailsScreenProps {
  onBack: () => void;
}

export default function PersonalDetailsScreen({ onBack }: PersonalDetailsScreenProps) {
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
        <h1 className="text-xl font-bold">Personal details</h1>
        <div className="w-10" />
      </div>

      <div className="px-4 py-6">
        <p className="text-sm text-gray-400 text-center mb-6 leading-relaxed">
          This is the information you provided during registration. To update this information please contact support.
        </p>

        <div className="space-y-4">
          <div className="bg-gray-800 rounded-xl p-4">
            <label className="text-xs text-gray-500 mb-2 block">Email</label>
            <input
              type="email"
              value="user@example.com"
              readOnly
              className="w-full bg-transparent text-white text-base outline-none"
            />
          </div>

          <div className="bg-gray-800 rounded-xl p-4">
            <label className="text-xs text-gray-500 mb-2 block">Date of birth</label>
            <input
              type="text"
              value="01/01/1990"
              readOnly
              className="w-full bg-transparent text-white text-base outline-none"
            />
          </div>

          <div className="bg-gray-800 rounded-xl p-4">
            <label className="text-xs text-gray-500 mb-2 block">Address</label>
            <input
              type="text"
              value="123 Main Street, City, Country"
              readOnly
              className="w-full bg-transparent text-white text-base outline-none"
            />
          </div>
        </div>

        <div className="mt-8">
          <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl py-3 font-semibold active:scale-98 transition-transform">
            Contact us
          </button>
        </div>
      </div>
    </div>
  );
}
