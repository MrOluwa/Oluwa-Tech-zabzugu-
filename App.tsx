
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AIChatAssistant from './components/AIChatAssistant';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TrainingPage from './pages/TrainingPage';
import ITServicesPage from './pages/ITServicesPage';
import PortfolioPage from './pages/PortfolioPage';
import ContactPage from './pages/ContactPage';
import MrOluwaPage from './pages/MrOluwaPage';

export type ViewState = 'home' | 'about' | 'training' | 'services' | 'portfolio' | 'contact' | 'mr-oluwa';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');

  // Handle back-to-top on view change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const renderView = () => {
    switch (currentView) {
      case 'about':
        return <AboutPage />;
      case 'training':
        return <TrainingPage />;
      case 'services':
        return <ITServicesPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'contact':
        return <ContactPage />;
      case 'mr-oluwa':
        return <MrOluwaPage onNavigate={setCurrentView} />;
      default:
        return <HomePage onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 selection:bg-blue-100 selection:text-blue-900 flex flex-col">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      <main className="flex-grow">
        {renderView()}
      </main>
      <Footer onNavigate={setCurrentView} />
      <AIChatAssistant />
    </div>
  );
};

export default App;
