import React, { useState } from 'react';
import { Menu, X, Landmark, Heart, Users, MailCheck, Share2 } from 'lucide-react';
import { Category } from '../types';

interface HeaderProps {
  currentView: 'home' | 'directory' | 'detail';
  setCurrentView: (view: 'home' | 'directory' | 'detail') => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  openSubscribeModal: () => void;
  openShareModal: () => void;
}

export default function Header({
  currentView,
  setCurrentView,
  selectedCategory,
  setSelectedCategory,
  openSubscribeModal,
  openShareModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (category: string) => {
    setSelectedCategory(category);
    setCurrentView('directory');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentView('home');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="bg-brand-surface/90 backdrop-blur-md shadow-sm border-b border-brand-outline-variant/10 w-full top-0 sticky z-50 transition-all duration-300">
      <div className="flex justify-between items-center w-full px-6 max-w-[1120px] mx-auto h-20">
        {/* Brand */}
        <a
          onClick={handleHomeClick}
          href="#"
          className="font-serif text-2xl md:text-[24px] font-bold text-brand-primary hover:text-brand-secondary transition-colors duration-300 shrink-0"
        >
          Eze's Therapy Session
        </a>

        {/* Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center space-x-8">
          <button
            onClick={() => handleNavClick('Health & Wellness')}
            className={`font-sans font-semibold text-sm hover:text-brand-primary tracking-wide transition-colors duration-300 pb-1 ${
              currentView === 'directory' && selectedCategory === 'Health & Wellness'
                ? 'text-brand-primary border-b-2 border-brand-primary'
                : 'text-brand-on-surface-variant'
            }`}
          >
            Health & Wellness
          </button>
          <button
            onClick={() => handleNavClick('Finance')}
            className={`font-sans font-semibold text-sm hover:text-brand-primary tracking-wide transition-colors duration-300 pb-1 ${
              currentView === 'directory' && selectedCategory === 'Finance'
                ? 'text-brand-primary border-b-2 border-brand-primary'
                : 'text-brand-on-surface-variant'
            }`}
          >
            Finance
          </button>
          <button
            onClick={() => handleNavClick('Family')}
            className={`font-sans font-semibold text-sm hover:text-brand-primary tracking-wide transition-colors duration-300 pb-1 ${
              currentView === 'directory' && selectedCategory === 'Family'
                ? 'text-brand-primary border-b-2 border-brand-primary'
                : 'text-brand-on-surface-variant'
            }`}
          >
            Family
          </button>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setCurrentView('directory');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`font-sans font-semibold text-sm hover:text-brand-primary tracking-wide transition-colors duration-300 pb-1 ${
              currentView === 'directory' && selectedCategory === 'All'
                ? 'text-brand-primary border-b-2 border-brand-primary'
                : 'text-brand-on-surface-variant'
            }`}
          >
            All Sessions
          </button>
        </nav>

        {/* Trailing Action */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={openShareModal}
            className="font-sans font-semibold text-xs tracking-wider text-brand-primary border border-brand-primary/20 hover:bg-brand-primary/5 px-5 py-3 rounded-full flex items-center gap-2 transition-all cursor-pointer"
            title="Share platform"
          >
            <Share2 className="w-3.5 h-3.5" />
            Share
          </button>
          <button
            onClick={openSubscribeModal}
            className="font-sans font-semibold text-xs tracking-wider bg-brand-primary text-brand-on-primary uppercase px-6 py-3 rounded-full hover:bg-brand-secondary hover:shadow-[0_4px_20px_rgba(74,101,79,0.15)] active:scale-95 transition-all duration-300 cursor-pointer"
          >
            Subscribe
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-brand-on-surface-variant p-2 hover:bg-brand-surface-high rounded-full transition-colors focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-brand-primary" /> : <Menu className="w-6 h-6 text-brand-primary" />}
        </button>
      </div>

      {/* Mobile Drawer (Smooth Transition) */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-[80px] left-0 w-full bg-brand-surface border-b border-brand-outline-variant/20 shadow-lg px-6 py-8 flex flex-col space-y-6 animate-fade-in z-40">
          <div className="flex flex-col space-y-4">
            <button
              onClick={() => handleNavClick('Health & Wellness')}
              className="flex items-center gap-3 font-sans font-semibold text-base py-3 px-4 rounded-lg bg-brand-surface-low hover:bg-brand-surface-high transition-colors text-brand-on-surface"
            >
              <Heart className="w-5 h-5 text-brand-primary" />
              Health & Wellness
            </button>
            <button
              onClick={() => handleNavClick('Finance')}
              className="flex items-center gap-3 font-sans font-semibold text-base py-3 px-4 rounded-lg bg-brand-surface-low hover:bg-brand-surface-high transition-colors text-brand-on-surface"
            >
              <Landmark className="w-5 h-5 text-brand-secondary" />
              Finance
            </button>
            <button
              onClick={() => handleNavClick('Family')}
              className="flex items-center gap-3 font-sans font-semibold text-base py-3 px-4 rounded-lg bg-brand-surface-low hover:bg-brand-surface-high transition-colors text-brand-on-surface"
            >
              <Users className="w-5 h-5 text-brand-tertiary" />
              Family
            </button>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setCurrentView('directory');
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 font-sans font-semibold text-base py-3 px-4 rounded-lg bg-brand-surface-low hover:bg-brand-surface-high transition-colors text-brand-on-surface"
            >
              <MailCheck className="w-5 h-5 text-brand-primary" />
              All Sessions
            </button>
          </div>

          <div className="pt-4 border-t border-brand-outline-variant/10 flex flex-col space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openShareModal();
              }}
              className="w-full text-center font-sans font-semibold text-sm tracking-wider uppercase border border-brand-primary/30 text-brand-primary py-3.5 rounded-xl transition-colors cursor-pointer"
            >
              Share Platform
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openSubscribeModal();
              }}
              className="w-full text-center font-sans font-semibold text-sm tracking-wider uppercase bg-brand-primary text-brand-on-primary py-3.5 rounded-xl shadow-md hover:bg-brand-secondary transition-colors"
            >
              Subscribe To Newsletter
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
