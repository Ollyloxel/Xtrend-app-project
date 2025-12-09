import {
  ArrowLeft,
  CreditCard,
  User,
  Lock,
  FileText,
  Settings as SettingsIcon,
  Bell,
  LogOut,
  ChevronRight,
  UserPlus,
  MessageSquare,
  MessageCircle
} from 'lucide-react';
import { useState } from 'react';

interface ProfileScreenProps {
  onBack: () => void;
}

type SubScreen = 'main' | 'payments' | 'personal' | 'privacy' | 'reports' | 'settings' | 'notifications' | 'invite' | 'feedback' | 'support';

export default function ProfileScreen({ onBack }: ProfileScreenProps) {
  const [accountType, setAccountType] = useState<'live' | 'demo'>('live');
  const [activeScreen, setActiveScreen] = useState<SubScreen>('main');

  const menuItems = [
    {
      id: 'payments' as SubScreen,
      icon: CreditCard,
      label: 'Payments',
      description: 'Manage deposits and withdrawals',
    },
    {
      id: 'personal' as SubScreen,
      icon: User,
      label: 'Personal details',
      description: 'Update your personal information',
    },
    {
      id: 'privacy' as SubScreen,
      icon: Lock,
      label: 'Privacy information',
      description: 'Cookie and privacy settings',
    },
    {
      id: 'reports' as SubScreen,
      icon: FileText,
      label: 'Reports',
      description: 'View trading history and reports',
    },
    {
      id: 'settings' as SubScreen,
      icon: SettingsIcon,
      label: 'Settings',
      description: 'App preferences and security',
    },
    {
      id: 'notifications' as SubScreen,
      icon: Bell,
      label: 'Notifications',
      description: 'Manage notification preferences',
    },
    {
      id: 'invite' as SubScreen,
      icon: UserPlus,
      label: 'Invite friends',
      description: 'Share the platform with friends',
    },
    {
      id: 'feedback' as SubScreen,
      icon: MessageSquare,
      label: 'Leave feedback',
      description: 'Help us improve the platform',
    },
    {
      id: 'support' as SubScreen,
      icon: MessageCircle,
      label: 'Live support',
      description: 'Get help from our support team',
    },
  ];

  if (activeScreen === 'payments') {
    return <PaymentsScreen onBack={() => setActiveScreen('main')} />;
  }

  if (activeScreen === 'personal') {
    return <PersonalDetailsScreen onBack={() => setActiveScreen('main')} />;
  }

  if (activeScreen === 'privacy') {
    return <PrivacyScreen onBack={() => setActiveScreen('main')} />;
  }

  if (activeScreen === 'reports') {
    return <ReportsScreen onBack={() => setActiveScreen('main')} />;
  }

  if (activeScreen === 'settings') {
    return <SettingsScreen onBack={() => setActiveScreen('main')} />;
  }

  if (activeScreen === 'notifications') {
    return <NotificationsScreen onBack={() => setActiveScreen('main')} />;
  }

  if (activeScreen === 'invite') {
    return <InviteFriendsScreen onBack={() => setActiveScreen('main')} />;
  }

  if (activeScreen === 'feedback') {
    return <FeedbackScreen onBack={() => setActiveScreen('main')} />;
  }

  if (activeScreen === 'support') {
    return <LiveSupportScreen onBack={() => setActiveScreen('main')} />;
  }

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
        <h1 className="text-xl font-bold">Profile</h1>
        <div className="w-10" />
      </div>

      <div className="px-4 py-6">
        <div className="bg-gray-800 rounded-2xl p-1 flex gap-1 mb-6">
          <button
            onClick={() => setAccountType('live')}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
              accountType === 'live'
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg'
                : 'text-gray-400'
            }`}
          >
            Live Account
          </button>
          <button
            onClick={() => setAccountType('demo')}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
              accountType === 'demo'
                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                : 'text-gray-400'
            }`}
          >
            Demo Account
          </button>
        </div>

        <div className="bg-gray-800 rounded-2xl p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-400 mb-1">Available Balance</p>
              <p className="text-3xl font-bold">zł0.00</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center">
              <User className="w-6 h-6 text-gray-400" />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-700">
            <div>
              <p className="text-xs text-gray-400 mb-1">Equity</p>
              <p className="text-sm font-semibold">zł0.00</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">P&L</p>
              <p className="text-sm font-semibold">zł0</p>
            </div>
            <div>
              <p className="text-xs text-gray-400 mb-1">Margin</p>
              <p className="text-sm font-semibold">zł0</p>
            </div>
          </div>
        </div>

        <div className="space-y-2 mb-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveScreen(item.id)}
                className="w-full bg-gray-800 rounded-xl p-4 flex items-center gap-4 active:scale-98 transition-transform"
              >
                <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-orange-400" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-white mb-0.5">{item.label}</p>
                  <p className="text-xs text-gray-400">{item.description}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-500 flex-shrink-0" />
              </button>
            );
          })}
        </div>

        <button className="w-full bg-red-600 rounded-xl p-4 flex items-center justify-center gap-3 active:scale-98 transition-transform">
          <LogOut className="w-5 h-5" />
          <span className="font-semibold">Log Out</span>
        </button>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 mb-2">Version 1.0.0</p>
          <p className="text-xs text-gray-500">
            Your funds are protected by our Investor compensation fund policy
          </p>
        </div>
      </div>
    </div>
  );
}

function PaymentsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      <div className="h-6 bg-black" />
      <div className="sticky top-6 bg-gray-900 z-10 px-4 py-4 flex items-center justify-between border-b border-gray-800">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold">Payments</h1>
        <div className="w-10" />
      </div>
      <div className="px-4 py-6">
        <div className="text-center mb-6">
          <p className="text-sm text-gray-400 mb-2">Available</p>
          <h2 className="text-5xl font-bold">zł0</h2>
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
            <span className="text-sm text-gray-400">Margin</span>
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
        </div>
      </div>
    </div>
  );
}

function PersonalDetailsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      <div className="h-6 bg-black" />
      <div className="sticky top-6 bg-gray-900 z-10 px-4 py-4 flex items-center justify-between border-b border-gray-800">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform">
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
            <input type="email" value="user@example.com" readOnly className="w-full bg-transparent text-white text-base outline-none" />
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <label className="text-xs text-gray-500 mb-2 block">Date of birth</label>
            <input type="text" value="01/01/1990" readOnly className="w-full bg-transparent text-white text-base outline-none" />
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <label className="text-xs text-gray-500 mb-2 block">Address</label>
            <input type="text" value="123 Main Street, City, Country" readOnly className="w-full bg-transparent text-white text-base outline-none" />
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

function PrivacyScreen({ onBack }: { onBack: () => void }) {
  const [analytics, setAnalytics] = useState(true);
  const [marketing, setMarketing] = useState(true);

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      <div className="h-6 bg-black" />
      <div className="sticky top-6 bg-gray-900 z-10 px-4 py-4 flex items-center justify-between border-b border-gray-800">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold">Privacy information</h1>
        <div className="w-10" />
      </div>
      <div className="px-4 py-6">
        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
          This app uses third-party technologies to provide and continually improve our services according to users' interests.
        </p>
        <h2 className="text-lg font-semibold text-orange-400 mb-4">Cookie policy</h2>
        <div className="space-y-3">
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-base font-semibold mb-1">Essential</h3>
                <p className="text-xs text-gray-400">Required for stable functionality</p>
              </div>
              <div className="ml-4 w-12 h-7 rounded-full bg-gray-600 flex-shrink-0">
                <div className="w-5 h-5 bg-gray-400 rounded-full translate-x-6 mt-1" />
              </div>
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-base font-semibold mb-1">Analytics</h3>
                <p className="text-xs text-gray-400">Help improve our application</p>
              </div>
              <button onClick={() => setAnalytics(!analytics)} className={`ml-4 w-12 h-7 rounded-full flex-shrink-0 ${analytics ? 'bg-orange-500' : 'bg-gray-700'}`}>
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${analytics ? 'translate-x-6' : 'translate-x-1'} mt-1`} />
              </button>
            </div>
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-base font-semibold mb-1">Marketing</h3>
                <p className="text-xs text-gray-400">Tailored content for you</p>
              </div>
              <button onClick={() => setMarketing(!marketing)} className={`ml-4 w-12 h-7 rounded-full flex-shrink-0 ${marketing ? 'bg-orange-500' : 'bg-gray-700'}`}>
                <div className={`w-5 h-5 bg-white rounded-full transition-transform ${marketing ? 'translate-x-6' : 'translate-x-1'} mt-1`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      <div className="h-6 bg-black" />
      <div className="sticky top-6 bg-gray-900 z-10 px-4 py-4 flex items-center justify-between border-b border-gray-800">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold">Reports</h1>
        <div className="w-10" />
      </div>
      <div className="px-4 py-6 space-y-3">
        <button className="w-full bg-gray-800 rounded-xl p-5 flex items-center justify-between active:scale-98 transition-transform">
          <span className="text-lg font-semibold">Funds history</span>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>
        <button className="w-full bg-gray-800 rounded-xl p-5 flex items-center justify-between active:scale-98 transition-transform">
          <span className="text-lg font-semibold">Trades history</span>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>
        <button className="w-full bg-gray-800 rounded-xl p-5 flex items-center justify-between active:scale-98 transition-transform">
          <span className="text-lg font-semibold">Orders history</span>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>
      </div>
    </div>
  );
}

function SettingsScreen({ onBack }: { onBack: () => void }) {
  const [darkTheme, setDarkTheme] = useState(true);
  const [twoFactor, setTwoFactor] = useState(true);

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      <div className="h-6 bg-black" />
      <div className="sticky top-6 bg-gray-900 z-10 px-4 py-4 flex items-center justify-between border-b border-gray-800">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold">Settings</h1>
        <div className="w-10" />
      </div>
      <div className="px-4 py-6 space-y-3">
        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between">
          <span className="text-base font-medium">Language</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-orange-400">English</span>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </div>
        </button>
        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between">
          <span className="text-base font-medium">Timezone</span>
          <div className="flex items-center gap-2">
            <span className="text-sm text-orange-400">Warsaw</span>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </div>
        </button>
        <div className="bg-gray-800 rounded-xl p-4 flex items-center justify-between">
          <span className="text-base font-medium">Dark theme</span>
          <button onClick={() => setDarkTheme(!darkTheme)} className={`w-12 h-7 rounded-full ${darkTheme ? 'bg-orange-500' : 'bg-gray-700'}`}>
            <div className={`w-5 h-5 bg-white rounded-full transition-transform ${darkTheme ? 'translate-x-6' : 'translate-x-1'} mt-1`} />
          </button>
        </div>
        <div className="bg-gray-800 rounded-xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-medium">Two-Factor Authentication</p>
              <p className="text-xs text-gray-400">Your account is protected</p>
            </div>
            <button onClick={() => setTwoFactor(!twoFactor)} className={`w-12 h-7 rounded-full ${twoFactor ? 'bg-orange-500' : 'bg-gray-700'}`}>
              <div className={`w-5 h-5 bg-white rounded-full transition-transform ${twoFactor ? 'translate-x-6' : 'translate-x-1'} mt-1`} />
            </button>
          </div>
        </div>
        <button className="w-full bg-gray-800 rounded-xl p-4 flex items-center justify-between">
          <span className="text-base font-medium">Notifications</span>
          <ChevronRight className="w-5 h-5 text-gray-500" />
        </button>
      </div>
    </div>
  );
}

function NotificationsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      <div className="h-6 bg-black" />
      <div className="sticky top-6 bg-gray-900 z-10 px-4 py-4 flex items-center justify-between border-b border-gray-800">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold">Notifications</h1>
        <div className="w-10" />
      </div>
      <div className="px-4 py-6">
        <p className="text-center text-gray-400">Notification preferences</p>
      </div>
    </div>
  );
}

function InviteFriendsScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white pb-20">
      <div className="h-6 bg-black" />
      <div className="sticky top-6 bg-transparent z-10 px-4 py-4">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-gray-800/50 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
      </div>
      <div className="px-4 py-6 flex flex-col items-center justify-between min-h-[calc(100vh-120px)]">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <h1 className="text-3xl font-bold mb-4">Like trading on Capital.com? Share it.</h1>

          <div className="my-12 relative">
            <div className="absolute -top-8 -left-8 w-4 h-4 rounded-full bg-yellow-400/30"></div>
            <div className="absolute -top-4 -right-4 w-3 h-3 rotate-45 bg-orange-400/20"></div>
            <div className="absolute -bottom-8 -left-12 w-3 h-3 rotate-45 bg-orange-400/20"></div>
            <div className="w-64 h-48 bg-gradient-to-br from-orange-200 to-orange-400 rounded-lg shadow-2xl transform perspective-1000 rotate-y-12 flex items-center justify-center p-6">
              <div className="bg-white/90 rounded w-full h-full flex flex-col justify-around p-4">
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                  <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                </div>
                <div className="space-y-2">
                  <div className="flex gap-1">
                    <div className="w-3 h-12 bg-orange-300 rounded"></div>
                    <div className="w-3 h-16 bg-blue-300 rounded"></div>
                    <div className="w-3 h-20 bg-purple-300 rounded"></div>
                    <div className="w-3 h-14 bg-orange-300 rounded"></div>
                    <div className="w-3 h-18 bg-blue-300 rounded"></div>
                    <div className="w-3 h-24 bg-purple-300 rounded"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="text-lg text-gray-300 mb-8">
            Invite experienced traders to try our user-friendly platform
          </p>

          <div className="w-full bg-gray-800/50 backdrop-blur-sm rounded-xl p-5 mb-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🎁</div>
              <div className="text-4xl font-bold">0</div>
            </div>
            <span className="text-gray-400">Joined friends</span>
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl py-4 font-semibold text-lg active:scale-98 transition-transform shadow-lg">
          Invite friends
        </button>
      </div>
    </div>
  );
}

function FeedbackScreen({ onBack }: { onBack: () => void }) {
  const [feedback, setFeedback] = useState('');

  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      <div className="h-6 bg-black" />
      <div className="sticky top-6 bg-gray-900 z-10 px-4 py-4 flex items-center justify-between border-b border-gray-800">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold">Leave feedback</h1>
        <div className="w-10" />
      </div>
      <div className="px-4 py-6 flex flex-col min-h-[calc(100vh-120px)]">
        <p className="text-sm text-gray-400 mb-6 leading-relaxed">
          Your feedback will help us to build the best trading platform that works for you.
        </p>

        <div className="flex-1">
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Feedback"
            className="w-full h-64 bg-gray-800 rounded-xl p-4 text-white placeholder-gray-500 outline-none focus:ring-2 focus:ring-orange-500 resize-none"
          />
        </div>

        <button
          className={`w-full rounded-xl py-3 font-semibold active:scale-98 transition-all mt-auto ${
            feedback.trim() ? 'bg-gradient-to-r from-orange-500 to-orange-600' : 'bg-gray-700 text-gray-500'
          }`}
          disabled={!feedback.trim()}
        >
          Submit
        </button>
      </div>
    </div>
  );
}

function LiveSupportScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white pb-20">
      <div className="h-6 bg-black" />
      <div className="sticky top-6 bg-gray-900 z-10 px-4 py-4 flex items-center justify-between border-b border-gray-800">
        <button onClick={onBack} aria-label="Go back" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center active:scale-95 transition-transform">
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        <h1 className="text-xl font-bold">Live support</h1>
        <div className="w-10" />
      </div>
      <div className="px-4 py-6 flex flex-col items-center justify-between min-h-[calc(100vh-120px)]">
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="mb-8 relative">
            <div className="w-32 h-32 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center transform rotate-12">
              <MessageCircle className="w-16 h-16 text-white transform -rotate-12" strokeWidth={1.5} />
            </div>
            <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br from-orange-400 to-orange-500 rounded-2xl flex items-center justify-center opacity-90">
              <MessageSquare className="w-10 h-10 text-white" strokeWidth={1.5} />
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-3">We would love to hear from you!</h2>
          <p className="text-gray-400 mb-8">
            Please choose your preferred method of communication.
          </p>
        </div>

        <div className="w-full space-y-3">
          <button className="w-full bg-gray-800 rounded-xl py-4 flex items-center justify-center gap-3 active:scale-98 transition-transform">
            <MessageSquare className="w-5 h-5" />
            <span className="font-semibold">Live Chat</span>
          </button>

          <button className="w-full bg-gray-800 rounded-xl py-4 flex items-center justify-center gap-3 active:scale-98 transition-transform">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
            </svg>
            <span className="font-semibold">Call us</span>
          </button>

          <button className="w-full bg-gray-800 rounded-xl py-4 flex items-center justify-center gap-3 active:scale-98 transition-transform">
            <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
              <MessageCircle className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold">Messenger</span>
          </button>

          <button className="w-full bg-gray-800 rounded-xl py-4 flex items-center justify-center gap-3 active:scale-98 transition-transform">
            <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
              <MessageCircle className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold">Whatsapp</span>
          </button>
        </div>
      </div>
    </div>
  );
}
