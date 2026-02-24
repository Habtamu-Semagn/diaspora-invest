import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-xl font-bold text-emerald-600">DiasporaInvest</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('how-it-works')} className="text-sm text-gray-700 hover:text-emerald-600 transition-colors">
              How It Works
            </button>
            <button onClick={() => scrollToSection('features')} className="text-sm text-gray-700 hover:text-emerald-600 transition-colors">
              Features
            </button>
            <button onClick={() => scrollToSection('trust')} className="text-sm text-gray-700 hover:text-emerald-600 transition-colors">
              Trust & Security
            </button>
            <button onClick={() => scrollToSection('faq')} className="text-sm text-gray-700 hover:text-emerald-600 transition-colors">
              FAQ
            </button>
            <Button onClick={() => scrollToSection('cta')} className="bg-emerald-600 hover:bg-emerald-700">
              Get Started
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-4 space-y-4">
            <button onClick={() => scrollToSection('how-it-works')} className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors">
              How It Works
            </button>
            <button onClick={() => scrollToSection('features')} className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors">
              Features
            </button>
            <button onClick={() => scrollToSection('trust')} className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors">
              Trust & Security
            </button>
            <button onClick={() => scrollToSection('faq')} className="block w-full text-left text-gray-700 hover:text-emerald-600 transition-colors">
              FAQ
            </button>
            <Button onClick={() => scrollToSection('cta')} className="w-full bg-emerald-600 hover:bg-emerald-700">
              Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
