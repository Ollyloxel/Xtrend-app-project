import Header from '../components/Header';
import GreetingSection from '../components/GreetingSection';
import IndicesCard from '../components/IndicesCard';
import FavoritesSection from '../components/FavoritesSection';
import PortfolioCard from '../components/PortfolioCard';
import { currencies, indicesData, favoritesData } from '../data/mockData';

interface HomeScreenProps {
  onNavigateToPortfolio: () => void;
  onOpenProfile: () => void;
}

export default function HomeScreen({ onNavigateToPortfolio, onOpenProfile }: HomeScreenProps) {
  return (
    <>
      <Header onOpenProfile={onOpenProfile} />
      <GreetingSection
        userName="Olly"
        selectedCurrency={currencies[0]}
        balance="0.00"
        margin="0"
      />
      <IndicesCard data={indicesData} />
      <FavoritesSection favorites={favoritesData} />
      <PortfolioCard onNavigate={onNavigateToPortfolio} />
      <div className="h-20" />
    </>
  );
}
