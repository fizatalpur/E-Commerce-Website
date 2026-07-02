import { useEffect } from 'react';
import NewsletterModal from '../../components/home/NewsletterModal';
import Header from '../../components/home/Header';
import MainContent from '../../components/home/MainContent';
import Footer from '../../components/home/Footer';
import HomeInteractions from '../../components/home/HomeInteractions';
import { HomeUIContext } from '../../context/HomeUIContext';
import { useHomeUI } from '../../hooks/useHomeUI';
import { useCart } from '../../hooks/useCart';

export default function Home() {
  const ui = useHomeUI();
  const cart = useCart();

  useEffect(() => {
    document.title = 'SindhMart - eCommerce Website';
  }, []);

  const contextValue = { ...ui, ...cart };

  return (
    <HomeUIContext.Provider value={contextValue}>
      <HomeInteractions />
      <NewsletterModal />
      <Header />
      <MainContent />
      <Footer />
    </HomeUIContext.Provider>
  );
}
