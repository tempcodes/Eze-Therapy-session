import React, { useState, useEffect } from 'react';
import { ArrowRight, Search, Heart, Landmark, Users, Archive, Grid, Share2 } from 'lucide-react';
import { Article } from '../types';

interface DirectoryViewProps {
  articles: Article[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  onReadArticle: (id: string) => void;
  onShareArticle: (article: Article) => void;
}

export default function DirectoryView({
  articles,
  selectedCategory,
  setSelectedCategory,
  onReadArticle,
  onShareArticle,
}: DirectoryViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);

  // Categories list
  const categories = ['All', 'Health & Wellness', 'Finance', 'Family'];

  // Reset pagination when category changes
  useEffect(() => {
    setVisibleCount(6);
  }, [selectedCategory]);

  // Filtered list
  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const visibleArticles = filteredArticles.slice(0, visibleCount);

  // Category classes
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
    <div className="w-full py-12 md:py-16">
      
      {/* Header Info */}
      <section className="mb-12 max-w-3xl">
        <h1 className="font-serif text-4xl md:text-[48px] font-bold text-brand-on-surface mb-6 tracking-tight leading-none">
          All Therapy Sessions
        </h1>
        <p className="font-sans text-lg text-brand-on-surface-variant leading-[1.7]">
          Browse our collection of guides for a better life. Take a moment to explore insights designed to bring clarity, emotional resilience, and practical wellness into your daily routine.
        </p>
      </section>

      {/* Filter Row & Search Bar */}
      <section className="mb-12 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        
        {/* Category Buttons */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-2 w-full md:w-auto -mx-6 px-6 md:mx-0 md:px-0">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 font-sans font-bold text-xs tracking-wider uppercase px-5 py-3 rounded-full transition-all duration-300 active:scale-95 cursor-pointer ${
                  isActive
                    ? 'bg-brand-primary text-brand-on-primary shadow-[0_4px_15px_rgba(74,101,79,0.18)]'
                    : 'bg-brand-secondary-container/50 text-brand-on-secondary-container hover:bg-brand-secondary-container/85 border border-brand-outline-variant/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Live Search */}
        <div className="relative w-full md:w-72">
          <input
            type="text"
            placeholder="Search sessions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-brand-surface border border-brand-outline-variant/30 rounded-full pl-10 pr-4 py-2.5 font-sans text-sm text-brand-on-surface placeholder:text-brand-on-surface-variant/50 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all duration-300"
          />
          <Search className="w-4 h-4 text-brand-on-surface-variant/60 absolute left-4.5 top-3.5" />
        </div>

      </section>

      {filteredArticles.length === 0 ? (
        <div className="text-center py-16 bg-brand-surface-low border border-brand-outline-variant/20 rounded-2xl">
          <p className="font-serif text-lg text-brand-on-surface-variant">
            No mindful sessions found in this category.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
            }}
            className="mt-4 font-sans font-bold text-xs text-brand-primary uppercase hover:underline"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          {/* Article Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => onReadArticle(article.id)}
                className="bg-brand-surface-lowest rounded-[24px] overflow-hidden flex flex-col shadow-[0_4px_30px_rgba(14,29,37,0.03)] border border-brand-outline-variant/10 hover:shadow-[0_12px_40px_rgba(14,29,37,0.07)] hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer"
              >
                <div className="relative w-full h-56 md:h-64 overflow-hidden bg-brand-surface-container">
                  <img
                    alt={article.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    src={article.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-on-surface/5 to-transparent pointer-events-none" />
                </div>

                <div className="p-6 md:p-8 flex flex-col flex-grow bg-brand-surface-lowest">
                  <span className={`inline-flex items-center font-sans font-bold text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-full self-start mb-4 ${getCategoryTheme(article.category)}`}>
                    {getCategoryIcon(article.category)}
                    {article.category}
                  </span>

                  <h2 className="font-serif text-xl font-bold text-brand-on-surface mb-3 group-hover:text-brand-primary transition-colors duration-200 line-clamp-2 leading-snug">
                    {article.title}
                  </h2>

                  <p className="font-sans text-sm text-brand-on-surface-variant mb-8 flex-grow leading-relaxed opacity-90 line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Profile & Link Divider */}
                  <div className="flex items-center justify-between pt-5 border-t border-brand-outline-variant/10 mt-auto">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-primary-container text-brand-on-primary-container flex items-center justify-center font-sans font-bold text-[13px] uppercase">
                        {article.author?.[0] || 'E'}
                      </div>
                      <span className="font-sans font-bold text-[13px] text-brand-on-surface">
                        {article.author}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onShareArticle(article);
                        }}
                        className="p-1.5 text-brand-on-surface-variant hover:text-brand-primary bg-brand-surface-low rounded-full transition-all duration-300 transform hover:scale-105 cursor-pointer"
                        title="Share this session"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-brand-primary group-hover:translate-x-1.5 transition-transform duration-300 flex items-center">
                        <span className="font-sans font-bold text-xs tracking-wider uppercase mr-1.5">Read</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>

              </article>
            ))}
          </section>

          {/* Load More Button */}
          {visibleCount < filteredArticles.length && (
            <div className="mt-16 flex justify-center">
              <button
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="bg-brand-surface text-brand-primary border border-brand-primary/20 font-sans font-bold text-xs tracking-wider uppercase px-8 py-3.5 rounded-full hover:bg-brand-primary hover:text-brand-on-primary hover:shadow-[0_4px_15px_rgba(74,101,79,0.12)] transition-all duration-300 active:scale-95 cursor-pointer shadow-sm"
              >
                Load More Sessions
              </button>
            </div>
          )}
        </>
      )}

    </div>
  );
}
