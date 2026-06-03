import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Share2, Twitter, Linkedin, Link2, Check, Bookmark, Heart, Landmark, Users } from 'lucide-react';
import { Article } from '../types';
import { getRelatedArticles } from '../data';

interface ArticleDetailProps {
  article: Article;
  onBackToDirectory: () => void;
  onReadArticle: (id: string) => void;
  onShareClick: () => void;
}

export default function ArticleDetail({ article, onBackToDirectory, onReadArticle, onShareClick }: ArticleDetailProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Get related articles
  const related = getRelatedArticles(article.id, article.category);

  // Monitor scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    // Reset copy confirmation and scroll view on change
    setCopied(false);
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Instantly calculate matching initial scroll progress (allowing for layout rendering)
    const initialTimer = setTimeout(() => {
      handleScroll();
    }, 100);

    // Check pre-existing bookmark
    const bookmarks = JSON.parse(localStorage.getItem('eze_bookmarks') || '[]');
    setIsBookmarked(bookmarks.includes(article.id));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(initialTimer);
    };
  }, [article.id]);

  // Handle bookmark
  const toggleBookmark = () => {
    const bookmarks = JSON.parse(localStorage.getItem('eze_bookmarks') || '[]');
    let updated;
    if (bookmarks.includes(article.id)) {
      updated = bookmarks.filter((id: string) => id !== article.id);
      setIsBookmarked(false);
    } else {
      updated = [...bookmarks, article.id];
      setIsBookmarked(true);
    }
    localStorage.setItem('eze_bookmarks', JSON.stringify(updated));
  };

  // Copy current details URL
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  // Get category colors
  const getCategoryClass = (category: string) => {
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

  return (
    <div className="w-full relative pb-16">
      
      {/* Visual Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-[3px] bg-brand-surface-container/35 z-[60]">
        <div
          className="h-full bg-gradient-to-r from-brand-secondary/80 to-brand-primary transition-all duration-75 ease-out shadow-[0_1px_4px_rgba(74,101,79,0.4)] relative"
          style={{ width: `${scrollProgress}%` }}
        >
          {/* Subtle glow point at the leading edge representing reading progress */}
          {scrollProgress > 0 && scrollProgress < 100 && (
            <div className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-2 bg-brand-inverse-primary rounded-full shadow-[0_0_8px_#b0ceb4] animate-pulse" />
          )}
        </div>
      </div>

      {/* Navigation Breadcrumb / Control */}
      <div className="max-w-[1120px] mx-auto px-6 pt-8">
        <button
          onClick={onBackToDirectory}
          className="font-sans font-bold text-xs tracking-wider uppercase text-brand-primary hover:text-brand-secondary inline-flex items-center gap-2 group transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 duration-300" />
          Back To All Sessions
        </button>
      </div>

      <article className="max-w-[1120px] mx-auto px-6 pt-12 pb-16">
        
        {/* Article Primary Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          
          <span className={`inline-block px-4 py-1.5 font-sans font-bold text-xs uppercase tracking-wider rounded-full mb-6 ${getCategoryClass(article.category)}`}>
            {article.category}
          </span>
          
          <h1 className="font-serif text-3xl md:text-[44px] lg:text-[48px] font-bold text-brand-on-surface mb-6 leading-[1.2] md:leading-[1.17] tracking-tight">
            {article.title}
          </h1>

          <div className="flex items-center justify-center space-x-3.5 font-sans text-sm text-brand-on-surface-variant font-medium">
            <span>By <strong className="text-brand-on-surface font-semibold">{article.author}</strong></span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-outline-variant/60" />
            <span>{article.date}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-brand-outline-variant/60" />
            <span>{article.readTime}</span>
          </div>
        </div>

        {/* Big Editorial Feature Banner */}
        <div className="w-full h-[380px] md:h-[550px] lg:h-[614px] rounded-2xl overflow-hidden shadow-[0_12px_45px_rgba(14,29,37,0.06)] mb-16 relative group">
          <img
            alt={article.alt}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
            src={article.image}
          />
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-on-surface/5 to-transparent pointer-events-none" />
          
          {/* Bookmark Button Floating on Image */}
          <button
            onClick={toggleBookmark}
            className="absolute top-6 right-6 p-3.5 rounded-full bg-brand-surface-lowest/95 hover:bg-brand-surface border border-brand-outline-variant/20 shadow-md transition-all active:scale-95 text-brand-primary"
            title={isBookmarked ? "Saved session" : "Save this session"}
          >
            <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-brand-primary text-brand-primary' : ''}`} />
          </button>
        </div>

        {/* Core Editorial Narrative */}
        <div className="max-w-2xl mx-auto">
          
          {/* Lead intro paragraph */}
          <p className="font-sans text-lg md:text-xl text-brand-on-surface-variant font-normal leading-[1.75] mb-10 opacity-95">
            {article.excerpt}
          </p>

          <p className="font-sans text-base md:text-lg text-brand-on-surface-variant font-normal leading-[1.75] mb-8">
            {article.content}
          </p>

          {/* Bullet points section */}
          {article.bullets && article.bullets.length > 0 && (
            <ul className="list-disc pl-6 mb-10 space-y-4">
              {article.bullets.map((bullet, idx) => {
                const parts = bullet.split(':');
                if (parts.length > 1) {
                  return (
                    <li key={idx} className="font-sans text-base md:text-lg text-brand-on-surface-variant leading-[1.7]">
                      <strong className="text-brand-on-surface font-semibold">{parts[0]}:</strong>
                      {parts.slice(1).join(':')}
                    </li>
                  );
                }
                return (
                  <li key={idx} className="font-sans text-base md:text-lg text-brand-on-surface-variant leading-[1.7]">
                    {bullet}
                  </li>
                );
              })}
            </ul>
          )}

          {/* Editorial Pull Quote */}
          {article.pullQuote && (
            <div className="relative py-12 my-12 border-y border-brand-outline-variant/30 text-center">
              <p className="font-serif text-lg md:text-xl lg:text-[22px] italic font-medium text-brand-primary max-w-lg mx-auto leading-relaxed">
                {article.pullQuote}
              </p>
            </div>
          )}

          {/* Dynamic Content Subsections */}
          {article.subsections && article.subsections.map((subsec, idx) => (
            <div key={idx} className="mt-12">
              <h2 className="font-serif text-[24px] md:text-[28px] font-semibold text-brand-on-surface mb-4">
                {subsec.title}
              </h2>
              <p className="font-sans text-base md:text-lg text-brand-on-surface-variant leading-[1.75] mb-8">
                {subsec.body}
              </p>
            </div>
          ))}

          {/* Social Sharing bar */}
          <div className="border-t border-brand-outline-variant/30 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <span className="font-sans font-bold text-xs tracking-wider uppercase text-brand-on-surface-variant">
              Share this Session
            </span>
            <div className="flex items-center space-x-3">
              <button
                onClick={onShareClick}
                className="font-sans font-semibold text-xs bg-brand-primary hover:bg-brand-secondary text-brand-on-primary px-5 py-2.5 rounded-full flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share Options
              </button>
              <button
                onClick={handleCopyLink}
                className="p-2.5 text-brand-on-surface-variant hover:text-brand-primary bg-brand-surface-low rounded-full transition-all duration-300 transform hover:scale-105 cursor-pointer"
                title="Quick Copy Link"
              >
                {copied ? <Check className="w-4 h-4 text-brand-primary" /> : <Link2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {copied && (
            <div className="mt-4 text-center">
              <span className="inline-block bg-brand-secondary-container text-brand-on-secondary-container font-sans text-xs font-semibold px-4 py-2 rounded-xl animate-fade-in border border-brand-outline-variant/30">
                Session link successfully copied to your clipboard.
              </span>
            </div>
          )}

        </div>

      </article>

      {/* Continue Your Journey (Bento Style Suggestion) */}
      <section className="bg-brand-surface-low py-16 border-t border-brand-outline-variant/10">
        <div className="max-w-[1120px] mx-auto px-6">
          <h3 className="font-serif text-[24px] font-semibold text-brand-on-surface mb-10 text-center">
            Continue Your Journey
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {related.map((pair) => (
              <a
                key={pair.id}
                onClick={(e) => {
                  e.preventDefault();
                  onReadArticle(pair.id);
                }}
                href={`#${pair.id}`}
                className="group block bg-brand-surface-lowest rounded-2xl overflow-hidden shadow-[0_4px_30px_rgba(14,29,37,0.02)] border border-brand-outline-variant/10 hover:shadow-[0_10px_40px_rgba(14,29,37,0.06)] hover:-translate-y-1 transition-all duration-300"
              >
                <div className="h-48 md:h-56 overflow-hidden relative">
                  <img
                    alt={pair.alt}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    src={pair.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-on-surface/5 to-transparent pointer-events-none" />
                </div>
                <div className="p-8">
                  <span className={`inline-block px-3 py-1 font-sans font-bold text-[10px] uppercase tracking-wider rounded-full mb-4 ${getCategoryClass(pair.category)}`}>
                    {pair.category}
                  </span>
                  <h4 className="font-serif text-lg md:text-xl font-bold text-brand-on-surface group-hover:text-brand-primary transition-colors duration-200 mb-3 line-clamp-2">
                    {pair.title}
                  </h4>
                  <p className="font-sans text-sm text-brand-on-surface-variant line-clamp-2 leading-relaxed font-normal">
                    {pair.excerpt}
                  </p>
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
