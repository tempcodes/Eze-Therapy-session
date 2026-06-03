/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import DirectoryView from './components/DirectoryView';
import ArticleDetail from './components/ArticleDetail';
import SubscribeModal from './components/SubscribeModal';
import ShareModal from './components/ShareModal';
import { ARTICLES } from './data';

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'directory' | 'detail'>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);
  
  // Sharing States
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [shareTitle, setShareTitle] = useState("Eze's Therapy Session");
  const [shareUrl, setShareUrl] = useState(window.location.origin);
  const [shareText, setShareText] = useState("A digital sanctuary for high-end wellness guides, wealth mindset practices, and relationship boundaries.");

  // Parse location hashes for deep-linking if applicable
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        const selected = ARTICLES.find(a => a.id === hash);
        if (selected) {
          setSelectedArticleId(selected.id);
          setCurrentView('detail');
        }
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Open particular article details
  const handleReadArticle = (id: string) => {
    setSelectedArticleId(id);
    setCurrentView('detail');
    // Set hash gently
    window.location.hash = id;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Back to All directory
  const handleBackToDirectory = () => {
    setCurrentView('directory');
    // Clear hash gently without full jump
    window.history.pushState('', document.title, window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Trigger detailed share modal
  const handleTriggerShare = (title: string, path: string, text?: string) => {
    setShareTitle(title);
    setShareUrl(`${window.location.origin}${path}`);
    if (text) {
      setShareText(text);
    } else {
      setShareText("Browse therapeutic guides and practices to cultivate wellness, intentional wealth, and deeper relationships.");
    }
    setIsShareOpen(true);
  };

  // Trigger general share
  const handleShareApp = () => {
    handleTriggerShare(
      "Eze's Therapy Session",
      "",
      "A digital sanctuary for high-end wellness guides, wealth mindset practices, and relationship boundaries."
    );
  };

  const currentArticle = ARTICLES.find(a => a.id === selectedArticleId) || ARTICLES[0];

  return (
    <div className="min-h-screen bg-brand-surface text-brand-on-surface font-sans flex flex-col justify-between selection:bg-brand-primary-container/30 selection:text-brand-on-primary-container">
      
      {/* Top Header App Bar */}
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        openSubscribeModal={() => setIsSubscribeOpen(true)}
        openShareModal={handleShareApp}
      />

      {/* Main Container */}
      <main className="flex-grow w-full max-w-[1120px] mx-auto px-6 pb-20">
        {currentView === 'home' && (
          <HomeView
            articles={ARTICLES}
            onReadArticle={handleReadArticle}
            onViewAll={() => {
              setSelectedCategory('All');
              setCurrentView('directory');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onShareArticle={(article) => handleTriggerShare(article.title, `#${article.id}`, article.excerpt)}
          />
        )}

        {currentView === 'directory' && (
          <DirectoryView
            articles={ARTICLES}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onReadArticle={handleReadArticle}
            onShareArticle={(article) => handleTriggerShare(article.title, `#${article.id}`, article.excerpt)}
          />
        )}

        {currentView === 'detail' && (
          <ArticleDetail
            article={currentArticle}
            onBackToDirectory={handleBackToDirectory}
            onReadArticle={handleReadArticle}
            onShareClick={() => handleTriggerShare(currentArticle.title, `#${currentArticle.id}`, currentArticle.excerpt)}
          />
        )}
      </main>

      {/* Shared Footer component */}
      <Footer
        setCurrentView={setCurrentView}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Overlay Subscription Modal */}
      <SubscribeModal
        isOpen={isSubscribeOpen}
        onClose={() => setIsSubscribeOpen(false)}
      />

      {/* Generalized share details overlay */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        title={shareTitle}
        url={shareUrl}
        text={shareText}
      />

    </div>
  );
}
