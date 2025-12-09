import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface PrivacyScreenProps {
  onBack: () => void;
}

export default function PrivacyScreen({ onBack }: PrivacyScreenProps) {
  const [essential, setEssential] = useState(true);
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);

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
        <h1 className="text-xl font-bold">Privacy information</h1>
        <div className="w-10" />
      </div>

      <div className="px-4 py-6">
        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
          This app uses third-party technologies to provide and continually improve our services according to users' interests. I agree and may revoke or change my consent at any time with effect for the future.
        </p>

        <h2 className="text-lg font-semibold text-orange-400 mb-4">Cookie policy</h2>

        <div className="space-y-3">
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className="text-base font-semibold mb-1">Essential</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  These cookies are required for stable functionality of our platform and cannot be switched off.
                </p>
              </div>
              <button
                onClick={() => setEssential(!essential)}
                className={`ml-4 w-12 h-7 rounded-full transition-colors flex-shrink-0 ${
                  essential ? 'bg-gray-600' : 'bg-gray-700'
                }`}
                disabled
              >
                <div
                  className={`w-5 h-5 bg-gray-400 rounded-full transition-transform ${
                    essential ? 'translate-x-6' : 'translate-x-1'
                  } mt-1`}
                />
              </button>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className="text-base font-semibold mb-1">Analytics</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  We use these cookies to gain information on your mobile app usage and help improve our application performance.
                </p>
              </div>
              <button
                onClick={() => setAnalytics(!analytics)}
                className={`ml-4 w-12 h-7 rounded-full transition-colors flex-shrink-0 ${
                  analytics ? 'bg-orange-500' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    analytics ? 'translate-x-6' : 'translate-x-1'
                  } mt-1`}
                />
              </button>
            </div>
          </div>

          <div className="bg-gray-800 rounded-xl p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className="text-base font-semibold mb-1">Marketing</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  These cookies are shared with our advertising partners to help tailor content and require your consent for any data sharing.
                </p>
              </div>
              <button
                onClick={() => setMarketing(!marketing)}
                className={`ml-4 w-12 h-7 rounded-full transition-colors flex-shrink-0 ${
                  marketing ? 'bg-orange-500' : 'bg-gray-700'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    marketing ? 'translate-x-6' : 'translate-x-1'
                  } mt-1`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
