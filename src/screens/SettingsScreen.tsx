import { ArrowLeft, Globe, Clock, Palette, Star, Home, Bell, Shield, Fingerprint, Lock, Smartphone, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface SettingsScreenProps {
  onBack: () => void;
}

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [darkTheme, setDarkTheme] = useState(true);
  const [twoFactor, setTwoFactor] = useState(true);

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
        <h1 className="text-xl font-bold">Settings</h1>
        <div className="w-10" />
      </div>

      <div className="px-4 py-6 space-y-3 overflow-y-auto">
        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform">
          <div className="flex items-center gap-4">
            <Globe className="w-5 h-5 text-gray-400" />
            <span className="text-base font-medium">Language</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-orange-400">English</span>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </div>
        </button>

        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform">
          <div className="flex items-center gap-4">
            <Clock className="w-5 h-5 text-gray-400" />
            <span className="text-base font-medium">Timezone</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-orange-400">Warsaw</span>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </div>
        </button>

        <div className="bg-gray-800 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Palette className="w-5 h-5 text-gray-400" />
            <span className="text-base font-medium">Dark theme</span>
          </div>
          <button
            onClick={() => setDarkTheme(!darkTheme)}
            className={`w-12 h-7 rounded-full transition-colors ${
              darkTheme ? 'bg-orange-500' : 'bg-gray-700'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                darkTheme ? 'translate-x-6' : 'translate-x-1'
              } mt-1`}
            />
          </button>
        </div>

        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform">
          <div className="flex items-center gap-4">
            <Star className="w-5 h-5 text-gray-400" />
            <span className="text-base font-medium">Watchlist style</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-orange-400">Normal view</span>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </div>
        </button>

        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform">
          <div className="flex items-center gap-4">
            <Home className="w-5 h-5 text-gray-400" />
            <span className="text-base font-medium">Default tab</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-orange-400">Home</span>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </div>
        </button>

        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform">
          <div className="flex items-center gap-4">
            <Bell className="w-5 h-5 text-gray-400" />
            <span className="text-base font-medium">Notifications</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>

        <div className="bg-gray-800 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-4">
              <Shield className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-base font-medium">Two-Factor Authentication</p>
                <p className="text-xs text-gray-400">Your account is protected</p>
              </div>
            </div>
            <button
              onClick={() => setTwoFactor(!twoFactor)}
              className={`w-12 h-7 rounded-full transition-colors ${
                twoFactor ? 'bg-orange-500' : 'bg-gray-700'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  twoFactor ? 'translate-x-6' : 'translate-x-1'
                } mt-1`}
              />
            </button>
          </div>
        </div>

        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform">
          <div className="flex items-center gap-4">
            <Fingerprint className="w-5 h-5 text-gray-400" />
            <span className="text-base font-medium">Face ID and PIN</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-orange-400">Not active</span>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </div>
        </button>

        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform">
          <div className="flex items-center gap-4">
            <Lock className="w-5 h-5 text-gray-400" />
            <span className="text-base font-medium">Change password</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>

        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between active:scale-98 transition-transform">
          <div className="flex items-center gap-4">
            <Smartphone className="w-5 h-5 text-gray-400" />
            <span className="text-base font-medium">Device activity</span>
          </div>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>
      </div>
    </div>
  );
}
