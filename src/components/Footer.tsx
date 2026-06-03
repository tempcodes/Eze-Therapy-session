import React, { useState } from 'react';
import { Instagram, Twitter, Linkedin, Sparkles, Check, Loader2 } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: 'home' | 'directory' | 'detail') => void;
  setSelectedCategory: (cat: string) => void;
}

export default function Footer({ setCurrentView, setSelectedCategory }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    setTimeout(() => {
      // Simulate storage
      const existing = localStorage.getItem('eze_newsletter');
      const list = existing ? JSON.parse(existing) : [];
      list.push({ email, date: new Date().toISOString() });
      localStorage.setItem('eze_newsletter', JSON.stringify(list));

      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 5000);
    }, 1200);
  };

  const handleNavClick = (category: string) => {
    setSelectedCategory(category);
    setCurrentView('directory');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-surface-low border-t border-brand-outline-variant/20 w-full mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 px-6 py-16 max-w-[1120px] mx-auto">
        
        {/* Brand & Copyright */}
        <div className="flex flex-col space-y-4 pr-0 md:pr-8">
          <span className="font-serif text-[24px] font-bold text-brand-primary">
            Eze's Therapy Session
          </span>
          <p className="font-sans text-sm text-brand-on-surface-variant leading-relaxed opacity-90">
            A digital sanctuary for readers seeking personal growth. Elevate your mind, safeguard your wealth, and nurture your loved ones with unhurried mindfulness.
          </p>
          <p className="font-sans text-xs text-brand-on-surface-variant opacity-80 pt-4">
            © {new Date().getFullYear()} Eze's Therapy Session. Crafted with care as a premium wellness sanctuary. All rights reserved.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col space-y-4 md:px-8">
          <h4 className="font-sans font-bold text-[13px] text-brand-on-surface tracking-widest uppercase mb-2">
            Categories & Socials
          </h4>
          <ul className="space-y-3">
            <li>
              <button
                onClick={() => handleNavClick('Health & Wellness')}
                className="font-sans text-sm text-brand-on-surface-variant hover:text-brand-primary transition-colors text-left"
              >
                Health & Wellness
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick('Finance')}
                className="font-sans text-sm text-brand-on-surface-variant hover:text-brand-primary transition-colors text-left"
              >
                Finance
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick('Family')}
                className="font-sans text-sm text-brand-on-surface-variant hover:text-brand-primary transition-colors text-left"
              >
                Family
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick('All')}
                className="font-sans text-sm text-brand-on-surface-variant hover:text-brand-primary transition-colors text-left"
              >
                All Directory
              </button>
            </li>
          </ul>

          <div className="flex items-center space-x-4 pt-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-on-surface-variant hover:text-brand-primary transition-colors p-2 bg-brand-surface rounded-full shadow-sm"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-on-surface-variant hover:text-brand-primary transition-colors p-2 bg-brand-surface rounded-full shadow-sm"
              title="Twitter"
            >
              <Twitter className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-on-surface-variant hover:text-brand-primary transition-colors p-2 bg-brand-surface rounded-full shadow-sm"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Newsletter Request */}
        <div className="flex flex-col space-y-4">
          <h4 className="font-sans font-bold text-[13px] text-brand-on-surface tracking-widest uppercase mb-2">
            Weekly Newsletter
          </h4>
          <p className="font-sans text-sm text-brand-on-surface-variant leading-relaxed opacity-90 mb-2">
            Receive weekly mindful advice and high-end wellness insights straight to your inbox.
          </p>
          
          <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
            <div className="relative flex-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-brand-surface-lowest border border-brand-outline-variant/50 rounded-xl px-4 py-3 font-sans text-sm text-brand-on-surface placeholder:text-brand-on-surface-variant/55 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 transition-all duration-300"
                disabled={status === 'loading'}
              />
            </div>
            
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-brand-primary hover:bg-brand-secondary text-brand-on-primary font-sans font-semibold text-xs tracking-wider uppercase px-6 py-3.5 rounded-xl transition-all duration-300 active:scale-95 disabled:opacity-80 flex items-center justify-center gap-2"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Subscribing...
                </>
              ) : status === 'success' ? (
                <>
                  <Check className="w-4 h-4" />
                  Awaiting Sanctuary!
                </>
              ) : (
                'Subscribe'
              )}
            </button>
          </form>

          {status === 'success' && (
            <div className="text-xs text-brand-primary font-semibold flex items-center gap-1.5 animate-fade-in bg-brand-secondary-container/30 px-3 py-2 rounded-lg border border-brand-primary-container/20">
              <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
              Thank you! You have entered the mindful space.
            </div>
          )}
        </div>

      </div>
    </footer>
  );
}
