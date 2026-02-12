import { Shield, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface HeaderProps {
  onStartAnalysis?: () => void;
  currentView?: 'home' | 'form' | 'results';
  onNavigateHome?: () => void;
}

const Header = ({ onStartAnalysis, currentView = 'home', onNavigateHome }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleStart = () => {
    if (onStartAnalysis) {
      onStartAnalysis();
    }
    setIsMenuOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (currentView !== 'home') {
      e.preventDefault();
      if (onNavigateHome) {
        onNavigateHome();
      }
      // Scroll to section after navigation
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Shield className="w-8 h-8 text-primary transition-all duration-300 group-hover:drop-shadow-[0_0_8px_hsl(185_80%_50%_/_0.6)]" />
              <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="font-display text-xl font-bold tracking-wider">
              <span className="gradient-text">PC</span>
              <span className="text-foreground"> Guardian</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="text-muted-foreground hover:text-primary transition-colors duration-200">
              Fonctionnalités
            </a>
            <a href="#how-it-works" onClick={(e) => handleNavClick(e, 'how-it-works')} className="text-muted-foreground hover:text-primary transition-colors duration-200">
              Comment ça marche
            </a>
            <a href="#guide" onClick={(e) => handleNavClick(e, 'guide')} className="text-muted-foreground hover:text-primary transition-colors duration-200">
              Guide
            </a>
            <Button variant="hero" size="sm" onClick={handleStart}>
              Commencer
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pt-4 pb-2 flex flex-col gap-4 animate-fade-in">
            <a href="#features" onClick={(e) => handleNavClick(e, 'features')} className="text-muted-foreground hover:text-primary transition-colors duration-200 py-2">
              Fonctionnalités
            </a>
            <a href="#how-it-works" onClick={(e) => handleNavClick(e, 'how-it-works')} className="text-muted-foreground hover:text-primary transition-colors duration-200 py-2">
              Comment ça marche
            </a>
            <a href="#guide" onClick={(e) => handleNavClick(e, 'guide')} className="text-muted-foreground hover:text-primary transition-colors duration-200 py-2">
              Guide
            </a>
            <Button variant="hero" size="sm" className="w-full" onClick={handleStart}>
              Commencer
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
