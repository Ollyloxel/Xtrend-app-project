import { useState } from 'react';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import PortfolioScreen from './screens/PortfolioScreen';
import ProfileScreen from './screens/ProfileScreen';
import WatchlistScreen from './screens/WatchlistScreen';
import SearchScreen from './screens/SearchScreen';
import ComingSoonScreen from './screens/ComingSoonScreen';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showProfile, setShowProfile] = useState(false);

  const handleNavigateToPortfolio = () => {
    setActiveTab('portfolio');
  };

  const handleOpenProfile = () => {
    setShowProfile(true);
  };

  const handleCloseProfile = () => {
    setShowProfile(false);
  };

  if (showProfile) {
    return (
      <div className="min-h-screen bg-gray-100">
        <ProfileScreen onBack={handleCloseProfile} />
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
    );
  }

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigateToPortfolio={handleNavigateToPortfolio} onOpenProfile={handleOpenProfile} />;
      case 'watchlist':
        return <WatchlistScreen onOpenProfile={handleOpenProfile} />;
      case 'portfolio':
        return <PortfolioScreen onOpenProfile={handleOpenProfile} />;
      case 'search':
        return <SearchScreen />;
      case 'news':
        return <ComingSoonScreen title="News" onOpenProfile={handleOpenProfile} />;
      default:
        return <HomeScreen onNavigateToPortfolio={handleNavigateToPortfolio} onOpenProfile={handleOpenProfile} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {renderScreen()}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;
