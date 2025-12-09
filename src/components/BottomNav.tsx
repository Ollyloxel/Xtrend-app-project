import { Home, TrendingUp, Briefcase, Search, Newspaper } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'watchlist', label: 'Watchlists', icon: TrendingUp },
    { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'news', label: 'News', icon: Newspaper },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-inset-bottom">
      <div className="flex items-center justify-around h-[70px] px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center justify-center flex-1 gap-1 active:scale-95 transition-transform"
            >
              <Icon
                className="w-6 h-6"
                style={{
                  color: isActive ? '#D88147' : '#9B9B9B',
                  strokeWidth: isActive ? 2.5 : 2,
                }}
              />
              <span
                className="text-xs font-medium"
                style={{
                  color: isActive ? '#D88147' : '#9B9B9B',
                }}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
