import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import HowItWorksSection from '@/components/HowItWorksSection';
import SpecsGuide from '@/components/SpecsGuide';
import SpecsForm from '@/components/SpecsForm';
import ResultsSection from '@/components/ResultsSection';
import Footer from '@/components/Footer';
import { PCSpecs } from '@/types/pc-specs';

type View = 'home' | 'form' | 'results';

const Index = () => {
  const [view, setView] = useState<View>('home');
  const [specs, setSpecs] = useState<PCSpecs | null>(null);

  const handleStartAnalysis = () => {
    setView('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFormSubmit = (submittedSpecs: PCSpecs) => {
    setSpecs(submittedSpecs);
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHome = () => {
    setView('home');
    setSpecs(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToForm = () => {
    setView('form');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onStartAnalysis={handleStartAnalysis} currentView={view} onNavigateHome={handleBackToHome} />
      
      {view === 'home' && (
        <>
          <HeroSection onStart={handleStartAnalysis} />
          <FeaturesSection />
          <HowItWorksSection />
          <SpecsGuide />
        </>
      )}

      {view === 'form' && (
        <SpecsForm onSubmit={handleFormSubmit} onBack={handleBackToHome} />
      )}

      {view === 'results' && specs && (
        <ResultsSection specs={specs} onBack={handleBackToHome} />
      )}

      <Footer />
    </div>
  );
};

export default Index;
