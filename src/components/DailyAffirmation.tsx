import React, { useState, useEffect } from 'react';
import { Sparkles, Copy, Check, RotateCw, Wind, PenTool, CheckSquare, Heart, Landmark, BookOpen } from 'lucide-react';

interface Affirmation {
  id: number;
  text: string;
  source: string;
  prompt: string;
  category: 'Wellness' | 'Wealth' | 'Wisdom';
}

const AFFIRMATIONS: Affirmation[] = [
  {
    id: 1,
    text: "My mind is a sanctuary. I choose which thoughts are allowed to take root today.",
    source: "Eze",
    prompt: "Take 3 deep breaths and identify one thought you are choosing to release right now.",
    category: "Wellness"
  },
  {
    id: 2,
    text: "Reclaiming peace isn't an act of luxury; it is a profound act of self-care and respect.",
    source: "Eze",
    prompt: "Power off all screens for 30 minutes at some point today to honor your quiet time.",
    category: "Wellness"
  },
  {
    id: 3,
    text: "I do not carry the responsibility to fix every ancestral pattern today. I just choose not to pass it forward.",
    source: "Eze",
    prompt: "Write down or mentally note one pattern of stress you won't participate in today.",
    category: "Wisdom"
  },
  {
    id: 4,
    text: "Financial security is an act of love for my future self. I spend today with gratitude and alignment.",
    source: "Eze",
    prompt: "Identify one non-essential spending trigger and practice a calm 48-hour delay.",
    category: "Wealth"
  },
  {
    id: 5,
    text: "Clear boundaries are not walls to keep others away, but bridges that outline how to walk together safely.",
    source: "Eze",
    prompt: "Express a personal capacity limit warmly today using an 'I' statement.",
    category: "Wisdom"
  },
  {
    id: 6,
    text: "How I build the first hour of my day sets the foundation for the structural integrity of the rest.",
    source: "Eze",
    prompt: "Keep devices out of reach during the first hour of your evening or morning today.",
    category: "Wellness"
  },
  {
    id: 7,
    text: "My worth is not defined by chronic rush. I am allowed to step away, align, and proceed with deliberate warmth.",
    source: "Eze",
    prompt: "Pause for one minute between tasks today, letting your shoulders drop completely.",
    category: "Wisdom"
  },
  {
    id: 8,
    text: "Peace is not the absolute absence of noise, but the quiet center at the heart of the storm.",
    source: "Eze",
    prompt: "In a chaotic moment today, touch a physical object and focus entirely on its physical texture.",
    category: "Wellness"
  },
  {
    id: 9,
    text: "Today, I feed my second brain—my gut—and my heart with gentle nourishment and loving hydration.",
    source: "Eze",
    prompt: "Drink a full glass of clean water slowly before your next meal, breathing with appreciation.",
    category: "Wellness"
  },
  {
    id: 10,
    text: "I will step outside, feel gravity hold my frame, and welcome the present moment exactly as it is.",
    source: "Eze",
    prompt: "Step outside for 2 minutes, look up at the sky, and list three green things you see.",
    category: "Wisdom"
  }
];

export default function DailyAffirmation() {
  const [affirmation, setAffirmation] = useState<Affirmation>(AFFIRMATIONS[0]);
  const [copied, setCopied] = useState(false);
  const [journalText, setJournalText] = useState('');
  const [savedIntention, setSavedIntention] = useState('');
  
  // Breathing animation states
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale' | 'done'>('inhale');
  const [breathCount, setBreathCount] = useState(4);

  // Initialize with stable daily affirmation based on calendar day
  useEffect(() => {
    const today = new Date().getDate();
    const index = today % AFFIRMATIONS.length;
    setAffirmation(AFFIRMATIONS[index]);

    // Load any saved intention for today
    const stored = localStorage.getItem(`eze_intention_${new Date().toISOString().split('T')[0]}`);
    if (stored) {
      setSavedIntention(stored);
    }
  }, []);

  const handleRandomize = () => {
    let next;
    do {
      next = AFFIRMATIONS[Math.floor(Math.random() * AFFIRMATIONS.length)];
    } while (next.id === affirmation.id && AFFIRMATIONS.length > 1);
    setAffirmation(next);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${affirmation.text}" — ${affirmation.source}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSaveIntention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalText.trim()) return;

    const todayStr = new Date().toISOString().split('T')[0];
    localStorage.setItem(`eze_intention_${todayStr}`, journalText);
    setSavedIntention(journalText);
    setJournalText('');
  };

  const handleClearIntention = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    localStorage.removeItem(`eze_intention_${todayStr}`);
    setSavedIntention('');
  };

  // Breathing guide lifecycle
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isBreathing) {
      if (breathPhase === 'inhale') {
        if (breathCount > 1) {
          timer = setTimeout(() => setBreathCount(breathCount - 1), 1000);
        } else {
          setBreathPhase('hold');
          setBreathCount(4);
        }
      } else if (breathPhase === 'hold') {
        if (breathCount > 1) {
          timer = setTimeout(() => setBreathCount(breathCount - 1), 1000);
        } else {
          setBreathPhase('exhale');
          setBreathCount(4);
        }
      } else if (breathPhase === 'exhale') {
        if (breathCount > 1) {
          timer = setTimeout(() => setBreathCount(breathCount - 1), 1000);
        } else {
          setBreathPhase('done');
        }
      }
    }
    return () => clearTimeout(timer);
  }, [isBreathing, breathPhase, breathCount]);

  const startBreathing = () => {
    setIsBreathing(true);
    setBreathPhase('inhale');
    setBreathCount(4);
  };

  const stopBreathing = () => {
    setIsBreathing(false);
    setBreathPhase('inhale');
  };

  const getBreathInstructions = () => {
    switch (breathPhase) {
      case 'inhale':
        return { text: 'Breathe in slowly...', size: 'scale-125 bg-brand-primary-container/20' };
      case 'hold':
        return { text: 'Hold your breath...', size: 'scale-125 bg-brand-secondary-container/40' };
      case 'exhale':
        return { text: 'Release completely...', size: 'scale-100 bg-brand-primary/10' };
      case 'done':
        return { text: 'Nervous system anchored.', size: 'scale-100 bg-brand-primary/20' };
    }
  };

  const instructions = getBreathInstructions();

  return (
    <section id="daily-affirmation" className="py-12 border-t border-brand-outline-variant/20 animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-stretch">
          
          {/* Main Card */}
          <div className="flex-1 bg-brand-surface-lowest rounded-3xl p-8 shadow-[0_4px_30px_rgba(14,29,37,0.03)] border border-brand-outline-variant/10 flex flex-col justify-between relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary-container/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-tertiary-container/10 rounded-full blur-2xl pointer-events-none" />
            
            {/* Top Indicator */}
            <div className="flex justify-between items-center mb-6 relative z-10">
              <span className="flex items-center gap-1.5 font-sans font-bold text-[11px] uppercase tracking-wider text-brand-primary">
                <Sparkles className="w-3.5 h-3.5" />
                Affirmation for Today
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 text-brand-on-surface-variant hover:text-brand-primary bg-brand-surface-low rounded-full transition-colors cursor-pointer"
                  title="Copy quote"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={handleRandomize}
                  className="p-2 text-brand-on-surface-variant hover:text-brand-primary bg-brand-surface-low rounded-full transition-colors cursor-pointer"
                  title="Receive another"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Core Quote Content */}
            <div className="mb-8 relative z-10">
              <span className="font-serif text-5xl text-brand-primary/20 absolute -top-8 -left-2 select-none">“</span>
              <p className="font-serif text-xl md:text-[23px] text-brand-on-surface italic font-medium leading-relaxed pl-4 pr-2">
                {affirmation.text}
              </p>
              <p className="font-sans font-bold text-xs text-brand-primary-container uppercase tracking-wider text-right mt-3">
                — {affirmation.source}
              </p>
            </div>

            {/* Micro-Prompt Action */}
            <div className="bg-brand-surface-low border border-brand-outline-variant/10 rounded-2xl p-5 relative z-10">
              <p className="font-sans font-bold text-[10px] uppercase tracking-widest text-brand-primary mb-1">
                Mindful Exercise
              </p>
              <p className="font-sans text-sm text-brand-on-surface-variant leading-relaxed">
                {affirmation.prompt}
              </p>
            </div>

          </div>

          {/* Dynamic Interactive Panel */}
          <div className="w-full md:w-[350px] bg-brand-surface border border-brand-outline-variant/20 rounded-3xl p-8 flex flex-col justify-between">
            {/* Mindful breathing module or journal reflection */}
            {!isBreathing ? (
              <div className="flex flex-col h-full justify-between space-y-6">
                <div>
                  <h3 className="font-serif text-lg font-bold text-brand-on-surface mb-2 flex items-center gap-2">
                    <Wind className="w-5 h-5 text-brand-primary" />
                    Breathe & Absorb
                  </h3>
                  <p className="font-sans text-xs text-brand-on-surface-variant leading-relaxed">
                    Take a 12-second mindful break to calm your sympathetic nervous system and absorb today's truth.
                  </p>
                  <button
                    onClick={startBreathing}
                    className="w-full mt-4 bg-brand-primary hover:bg-brand-secondary text-brand-on-primary font-sans font-semibold text-xs tracking-wider uppercase py-3 rounded-full shadow-md transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Start Breathing Cycle
                  </button>
                </div>

                <div className="pt-6 border-t border-brand-outline-variant/15 flex-grow flex flex-col justify-end">
                  <h4 className="font-serif text-sm font-bold text-brand-on-surface mb-2 flex items-center gap-2">
                    <PenTool className="w-4 h-4 text-brand-primary" />
                    Today's Intention
                  </h4>
                  
                  {savedIntention ? (
                    <div className="bg-brand-surface-lowest border border-brand-outline-variant/20 rounded-xl p-4 relative">
                      <p className="font-sans text-sm text-brand-on-surface leading-normal italic">
                        "{savedIntention}"
                      </p>
                      <button
                        onClick={handleClearIntention}
                        className="text-[10px] font-sans font-bold uppercase tracking-wider text-brand-on-surface-variant/70 hover:text-brand-primary mt-2 flex justify-end w-full cursor-pointer"
                      >
                        Clear Intention
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSaveIntention} className="space-y-3">
                      <p className="font-sans text-xs text-brand-on-surface-variant leading-relaxed mb-1">
                        Settle your target focus for today. What are you cultivating?
                      </p>
                      <input
                        type="text"
                        required
                        value={journalText}
                        onChange={(e) => setJournalText(e.target.value)}
                        placeholder="e.g., Gentleness with myself..."
                        className="w-full bg-brand-surface-lowest border border-brand-outline-variant/40 rounded-xl px-4 py-2.5 font-sans text-xs text-brand-on-surface placeholder:text-brand-on-surface-variant/40 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/10 transition-colors"
                      />
                      <button
                        type="submit"
                        className="w-full bg-brand-surface-low border border-brand-primary/20 hover:bg-brand-primary hover:text-brand-on-primary text-brand-primary font-sans font-bold text-[10px] tracking-wider uppercase py-2.5 rounded-lg transition-colors cursor-pointer"
                      >
                        Commit Intention
                      </button>
                    </form>
                  )}
                </div>
              </div>
            ) : (
              /* ACTIVE BREATHING GUIDE */
              <div className="flex flex-col items-center justify-between h-full text-center py-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 font-sans font-bold text-[10px] tracking-widest uppercase text-brand-primary">
                    <Wind className="w-3.5 h-3.5 animate-pulse" />
                    Guided Sanctuary
                  </span>
                  <h3 className="font-serif text-base font-bold text-brand-on-surface mt-1">
                    Quiet Your Nervous System
                  </h3>
                </div>

                {/* Expanding circle animation base with pure CSS transitions */}
                <div className="my-6 relative flex items-center justify-center">
                  <div className={`w-28 h-28 rounded-full flex items-center justify-center transition-all duration-[4000ms] ease-in-out transform ${instructions.size}`}>
                    <div className="w-16 h-16 rounded-full bg-brand-primary flex items-center justify-center text-brand-on-primary font-serif text-lg font-bold">
                      {breathPhase !== 'done' ? breathCount : '✓'}
                    </div>
                  </div>
                </div>

                <div className="space-y-4 w-full">
                  <p className="font-sans text-sm font-semibold text-brand-on-surface">
                    {instructions.text}
                  </p>

                  <div className="flex justify-center gap-1 pl-1">
                    {['inhale', 'hold', 'exhale'].map((p) => {
                      const isActive = breathPhase === p;
                      const isPast = 
                        (p === 'inhale' && (breathPhase === 'hold' || breathPhase === 'exhale' || breathPhase === 'done')) ||
                        (p === 'hold' && (breathPhase === 'exhale' || breathPhase === 'done')) ||
                        (p === 'exhale' && breathPhase === 'done');
                      return (
                        <div
                          key={p}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            isActive 
                              ? 'w-8 bg-brand-primary' 
                              : isPast 
                                ? 'w-4 bg-brand-primary-container' 
                                : 'w-4 bg-brand-outline-variant/30'
                          }`}
                        />
                      );
                    })}
                  </div>

                  {breathPhase === 'done' ? (
                    <button
                      onClick={stopBreathing}
                      className="w-full bg-brand-primary text-brand-on-primary font-sans font-semibold text-xs tracking-wider uppercase py-2.5 rounded-xl cursor-pointer"
                    >
                      Return to Daily Card
                    </button>
                  ) : (
                    <button
                      onClick={stopBreathing}
                      className="text-xs font-sans font-bold text-brand-on-surface-variant/75 hover:text-brand-primary uppercase cursor-pointer"
                    >
                      Skip Exercise
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
