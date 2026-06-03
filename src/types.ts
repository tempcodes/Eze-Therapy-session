/**
 * Types for Eze's Therapy Session Application
 */

export type Category = 'Health & Wellness' | 'Finance' | 'Family';

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string; // Dynamic HTML or paragraph sequences for full reading
  category: Category;
  image: string;
  alt: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  pullQuote?: string;
  bullets?: string[];
  subsections?: {
    title: string;
    body: string;
  }[];
}

export interface NewsletterSubscriber {
  email: string;
  timestamp: string;
}

export interface SavedSession {
  articleId: string;
  savedAt: string;
}
