import { ArrowRight, MoveRight, HelpCircle, Heart, Landmark, Users, Share2 } from 'lucide-react';
import { Article } from '../types';
import DailyAffirmation from './DailyAffirmation';

interface HomeViewProps {
  articles: Article[];
  onReadArticle: (id: string) => void;
  onViewAll: () => void;
  onShareArticle: (article: Article) => void;
}

export default function HomeView({ articles, onReadArticle, onViewAll, onShareArticle }: HomeViewProps) {
  // Get primary highlighted articles for the home page (specifically these three from mockup)
  const homeCardIds = [
    'reclaiming-your-morning-routine',
    'the-psychology-of-saving',
    'navigating-generational-gaps',
  ];

  const latestArticles = articles.filter(a => homeCardIds.includes(a.id));
  
  // Backfill if empty just in case
  if (latestArticles.length === 0) {
    latestArticles.push(...articles.slice(0, 3));
  }

  // Get color for categories
  const getCategoryTheme = (category: string) => {
    switch (category) {
      case 'Health & Wellness':
        return 'bg-brand-secondary-container text-brand-on-secondary-container';
      case 'Finance':
        return 'bg-brand-primary-container/20 text-brand-on-primary-container';
      case 'Family':
        return 'bg-brand-tertiary-container/35 text-brand-on-tertiary-container';
      default:
        return 'bg-brand-surface-high text-brand-on-surface';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Health & Wellness':
        return <Heart className="w-3 h-3 inline mr-1" />;
      case 'Finance':
        return <Landmark className="w-3 h-3 inline mr-1" />;
      case 'Family':
        return <Users className="w-3 h-3 inline mr-1" />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center min-h-[550px]">
        <div className="flex flex-col space-y-8 md:pr-12 animate-fade-in">
          <h1 className="font-serif text-4xl md:text-[48px] font-bold text-brand-on-surface leading-[1.2] md:leading-[1.17] tracking-tight">
            Welcome to Eze's Therapy Session: Your Guide to Living Your Best Life
          </h1>
          <p className="font-sans text-lg text-brand-on-surface-variant leading-[1.7] font-normal">
            Mindful advice on wellness, wealth, and wisdom. Step into a sanctuary designed to provide mental clarity, emotional resonance, and actionable guidance for a deeply fulfilling lifestyle.
          </p>
          <div>
            <button
              onClick={() => onReadArticle('the-art-of-mindful-mornings')}
              className="bg-brand-primary text-brand-on-primary font-sans font-bold text-sm tracking-wide px-8 py-4 rounded-full shadow-[0_4px_30px_rgb(74,101,79,0.12)] hover:-translate-y-0.5 hover:shadow-[0_8px_40px_rgba(74,101,79,0.22)] active:scale-[0.98] transition-all duration-300 cursor-pointer"
            >
              Start Reading
            </button>
          </div>
        </div>

        <div className="w-full aspect-[4/5] md:aspect-square relative rounded-2xl overflow-hidden shadow-[0_12px_45px_rgba(14,29,37,0.08)] transform hover:scale-[1.01] transition-transform duration-700">
          <img
            alt="A serene and inviting home sanctuary with soft natural light streaming through large windows, highlighting lush indoor plants and cozy, minimalist furniture."
            className="absolute inset-0 w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw0KiJX-28dzRXRcBRclC3qZA6tiljrZrEQSqnL-0H1gYVW1ftrMm-XoGkJySoulInb-uL1HBfmtQEWrYJrVuUBaDllYHumXdkw4PbvhbuYUYEp2-uWGTHLHbf7_xftT1HwFO4ex16O01sTEEBs6ljlyBwjPksQexlkBC9wHEbEqsIqNagAqPDM2HPOfsOxG59aZq_DDYB2AIan2PVmNzL9wonTgr0eV-raqaKMxJkvPbpX9o6sZi4T1jSww5G2dzptQJQrmPBltk"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-on-surface/10 to-transparent pointer-events-none" />
        </div>
      </section>

      {/* Daily Affirmation Feature */}
      <DailyAffirmation />

      {/* Featured Articles Section */}
      <section className="py-16 border-t border-brand-outline-variant/30">
        <div className="flex justify-between items-end mb-12">
          <h2 className="font-serif text-[28px] md:text-[32px] font-semibold text-brand-on-surface">
            Latest Sessions
          </h2>
          <button
            onClick={onViewAll}
            className="font-sans font-bold text-xs tracking-wider text-brand-primary hover:text-brand-secondary inline-flex items-center gap-2 group transition-all"
          >
            View All
            <MoveRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5 duration-300 text-brand-primary" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => onReadArticle(article.id)}
              className="bg-brand-surface-lowest rounded-2xl shadow-[0_4px_30px_rgba(14,29,37,0.03)] border border-brand-outline-variant/10 overflow-hidden flex flex-col hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(14,29,37,0.08)] transition-all duration-300 cursor-pointer group"
            >
              <div className="w-full aspect-[3/2] relative bg-brand-surface-container overflow-hidden">
                <img
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  src={article.image}
                />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <div className="mb-4">
                  <span className={`inline-flex items-center font-sans font-bold text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-full ${getCategoryTheme(article.category)}`}>
                    {getCategoryIcon(article.category)}
                    {article.category}
                  </span>
                </div>

                <h3 className="font-serif text-[22px] font-bold text-brand-on-surface line-clamp-2 md:group-hover:text-brand-primary transition-colors duration-200 mb-3">
                  {article.title}
                </h3>

                <p className="font-sans text-sm text-brand-on-surface-variant font-normal leading-relaxed mb-6 flex-grow line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex justify-between items-center mt-auto pt-2">
                  <div className="font-sans font-bold text-xs tracking-wider text-brand-primary group-hover:text-brand-secondary inline-flex items-center gap-1.5">
                    Read Session
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onShareArticle(article);
                    }}
                    className="p-2 text-brand-on-surface-variant hover:text-brand-primary bg-brand-surface-low rounded-full transition-all duration-300 transform hover:scale-105 cursor-pointer"
                    title="Share this session"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <button
            onClick={onViewAll}
            className="bg-brand-surface-high text-brand-on-surface font-sans font-bold text-sm px-8 py-4 rounded-xl w-full hover:bg-brand-surface-highest transition-colors"
          >
            View All Sessions
          </button>
        </div>
      </section>
    </div>
  );
}
