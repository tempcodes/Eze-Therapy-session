import React, { useState } from 'react';
import { X, CheckCircle, MailCheck, Sparkles, Loader2 } from 'lucide-react';

interface SubscribeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SubscribeModal({ isOpen, onClose }: SubscribeModalProps) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [interests, setInterests] = useState<string[]>(['Health & Wellness']);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  if (!isOpen) return null;

  const handleInterestToggle = (interest: string) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter((i) => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    setTimeout(() => {
      // Save subscription
      const list = JSON.parse(localStorage.getItem('eze_modal_subscriptions') || '[]');
      list.push({
        name,
        email,
        interests,
        subscribedAt: new Date().toISOString(),
      });
      localStorage.setItem('eze_modal_subscriptions', JSON.stringify(list));

      setStatus('success');
      // Auto-close modal after 3.5 seconds on success
      setTimeout(() => {
        onClose();
        // Reset
        setStatus('idle');
        setEmail('');
        setName('');
        setInterests(['Health & Wellness']);
      }, 3500);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-on-surface/40 backdrop-blur-sm transition-opacity duration-500"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative bg-brand-surface border border-brand-outline-variant/30 rounded-2xl w-full max-w-lg shadow-[0_20px_50px_rgba(14,29,37,0.15)] overflow-hidden animate-[pulse_1.5s_infinite_alternate] md:animate-none animate-fade-in z-50">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-brand-surface-high text-brand-on-surface-variant transition-colors z-10"
          aria-label="Close"
        >
          <X className="w-5 h-5 text-brand-primary" />
        </button>

        {status === 'success' ? (
          <div className="p-10 text-center flex flex-col items-center space-y-6">
            <CheckCircle className="w-16 h-16 text-brand-primary animate-bounce" />
            <h3 className="font-serif text-[26px] font-bold text-brand-on-surface">
              Welcome to the Sanctuary, {name || 'Seeker'}!
            </h3>
            <p className="font-sans text-sm text-brand-on-surface-variant max-w-sm leading-relaxed mx-auto">
              We have successfully registered your interest in <strong className="text-brand-primary">{interests.join(', ')}</strong>. May your morning routines reclaim deep, unhurried, and peaceful focus.
            </p>
            <div className="p-3 bg-brand-surface-low border border-brand-primary-container/20 rounded-xl text-xs font-semibold text-brand-primary-container flex items-center gap-1.5 animate-pulse">
              <Sparkles className="w-4 h-4 animate-spin text-brand-primary" />
              Preparing your first tailored reading session...
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubscribe} className="p-8 md:p-10 flex flex-col space-y-6">
            
            {/* Header info */}
            <div>
              <span className="inline-flex items-center gap-1.5 font-sans font-bold text-[10px] tracking-widest uppercase text-brand-primary mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                Join the Circle
              </span>
              <h3 className="font-serif text-[28px] font-bold text-brand-on-surface leading-snug">
                Subscribe to Mindful Insights
              </h3>
              <p className="font-sans text-sm text-brand-on-surface-variant leading-relaxed">
                Connect deeply with your personal growth. Enter your coordinates below to receive unhurried, high-fidelity advice weekly.
              </p>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <div>
                <label className="block font-sans font-bold text-xs tracking-wider uppercase text-brand-on-surface-variant mb-1.5">
                  Your First Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Alexis"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-brand-surface-lowest border border-brand-outline-variant/40 rounded-xl px-4 py-3 font-sans text-sm text-brand-on-surface placeholder:text-brand-on-surface-variant/40 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all duration-300"
                />
              </div>

              <div>
                <label className="block font-sans font-bold text-xs tracking-wider uppercase text-brand-on-surface-variant mb-1.5">
                  Your Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="alexis@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-brand-surface-lowest border border-brand-outline-variant/40 rounded-xl px-4 py-3 font-sans text-sm text-brand-on-surface placeholder:text-brand-on-surface-variant/40 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all duration-300"
                />
              </div>
            </div>

            {/* Interests checklist */}
            <div>
              <label className="block font-sans font-bold text-xs tracking-wider uppercase text-brand-on-surface-variant mb-2">
                Choose Your Mindful Focus
              </label>
              <div className="grid grid-cols-3 gap-2">
                {['Health & Wellness', 'Finance', 'Family'].map((cat) => {
                  const selected = interests.includes(cat);
                  return (
                    <button
                      type="button"
                      key={cat}
                      onClick={() => handleInterestToggle(cat)}
                      className={`font-sans py-2.5 px-3 rounded-xl border text-xs font-semibold tracking-wide transition-all duration-300 pointer-events-auto cursor-pointer ${
                        selected
                          ? 'bg-brand-secondary-container text-brand-on-secondary-container border-brand-primary-container/20 shadow-sm'
                          : 'bg-brand-surface-lowest text-brand-on-surface-variant border-brand-outline-variant/30 hover:bg-brand-surface-low'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Button action */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full bg-brand-primary text-brand-on-primary font-sans font-semibold text-xs tracking-wider uppercase py-4 rounded-xl shadow-md hover:bg-brand-secondary transition-all active:scale-[0.98] disabled:opacity-85 flex items-center justify-center gap-2 cursor-pointer"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating sanctuary pass...
                </>
              ) : (
                <>
                  <MailCheck className="w-4 h-4" />
                  Confirm Subscription
                </>
              )}
            </button>

          </form>
        )}

      </div>
    </div>
  );
}
