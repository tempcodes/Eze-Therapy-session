import React, { useState, useEffect } from 'react';
import { X, Copy, Check, Share2, Twitter, Linkedin, Facebook, MessageCircle, Mail, ExternalLink } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  url: string;
  text?: string;
}

export default function ShareModal({ isOpen, onClose, title, url, text = '' }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [canWebShare, setCanWebShare] = useState(false);

  useEffect(() => {
    if (navigator.share) {
      setCanWebShare(true);
    }
  }, []);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleWebShare = async () => {
    try {
      await navigator.share({
        title,
        text: text || `Check out ${title} on Eze's Therapy Session`,
        url,
      });
    } catch (err) {
      console.warn('Web Share failed or cancelled', err);
    }
  };

  // Social Share URLs
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `${text || `Check out "${title}"`}\n\n${url}`
  )}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `${text || `Check out "${title}"`}: ${url}`
  )}`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
  const emailUrl = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(
    `${text || "I found this beautiful, mindful content on Eze's Therapy Session and wanted to share it with you."}\n\nRead here: ${url}`
  )}`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-on-surface/40 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Content Container */}
      <div className="relative bg-brand-surface border border-brand-outline-variant/30 rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-fade-in z-50 p-6 md:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-brand-surface-high text-brand-on-surface-variant transition-colors z-10 cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5 text-brand-primary" />
        </button>

        {/* Title */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-1.5 font-sans font-bold text-[10px] tracking-widest uppercase text-brand-primary mb-1">
            <Share2 className="w-3.5 h-3.5 animate-pulse" />
            Share sanctuary
          </span>
          <h3 className="font-serif text-[22px] font-bold text-brand-on-surface leading-snug">
            Share this Session
          </h3>
          <p className="font-sans text-xs text-brand-on-surface-variant leading-relaxed">
            Invite your network to join this serene space. Every shared word multiplies our peaceful presence.
          </p>
        </div>

        {/* Content Preview Box */}
        <div className="bg-brand-surface-lowest border border-brand-outline-variant/20 rounded-xl p-4 mb-6">
          <p className="font-serif text-sm font-bold text-brand-primary mb-1 line-clamp-1">
            {title}
          </p>
          <p className="font-sans text-xs text-brand-on-surface-variant font-medium line-clamp-2">
            {text || "A digital sanctuary for high-end wellness guides, wealth mindset practices, and relationship boundaries."}
          </p>
          <div className="mt-2.5 flex items-center gap-1.5 text-brand-primary-container text-[11px] font-mono select-all overflow-hidden truncate">
            <ExternalLink className="w-3 h-3 shrink-0" />
            {url}
          </div>
        </div>

        {/* Copy Link Row */}
        <div className="flex gap-2 mb-6">
          <div className="relative flex-1">
            <input
              type="text"
              readOnly
              value={url}
              className="w-full bg-brand-surface-low border border-brand-outline-variant/30 rounded-xl pl-4 pr-10 py-3 font-sans text-xs text-brand-on-surface-variant/85 outline-none select-all"
            />
          </div>
          <button
            onClick={handleCopy}
            className="bg-brand-primary text-brand-on-primary font-sans font-semibold text-xs tracking-wider uppercase px-5 py-3 rounded-xl hover:bg-brand-secondary transition-all active:scale-95 flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </button>
        </div>

        {/* Custom Social Channels Grid */}
        <div className="grid grid-cols-5 gap-3 pt-4 border-t border-brand-outline-variant/10">
          
          {/* Twitter / X */}
          <a
            href={twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
            title="Share on X"
          >
            <div className="w-11 h-11 rounded-full bg-black/5 group-hover:bg-[#1DA1F2]/10 group-hover:text-[#1DA1F2] text-brand-on-surface-variant transition-all duration-300 flex items-center justify-center">
              <Twitter className="w-4.5 h-4.5" />
            </div>
            <span className="font-sans text-[10px] font-semibold text-brand-on-surface-variant group-hover:text-[#1DA1F2]">
              X
            </span>
          </a>

          {/* LinkedIn */}
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
            title="Share on LinkedIn"
          >
            <div className="w-11 h-11 rounded-full bg-black/5 group-hover:bg-[#0077b5]/10 group-hover:text-[#0077b5] text-brand-on-surface-variant transition-all duration-300 flex items-center justify-center">
              <Linkedin className="w-4.5 h-4.5" />
            </div>
            <span className="font-sans text-[10px] font-semibold text-brand-on-surface-variant group-hover:text-[#0077b5]">
              LinkedIn
            </span>
          </a>

          {/* Facebook */}
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
            title="Share on Facebook"
          >
            <div className="w-11 h-11 rounded-full bg-black/5 group-hover:bg-[#1877F2]/10 group-hover:text-[#1877F2] text-brand-on-surface-variant transition-all duration-300 flex items-center justify-center">
              <Facebook className="w-4.5 h-4.5" />
            </div>
            <span className="font-sans text-[10px] font-semibold text-brand-on-surface-variant group-hover:text-[#1877F2]">
              Facebook
            </span>
          </a>

          {/* WhatsApp */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
            title="Share on WhatsApp"
          >
            <div className="w-11 h-11 rounded-full bg-black/5 group-hover:bg-[#25D366]/10 group-hover:text-[#25D366] text-brand-on-surface-variant transition-all duration-300 flex items-center justify-center">
              <MessageCircle className="w-4.5 h-4.5" />
            </div>
            <span className="font-sans text-[10px] font-semibold text-brand-on-surface-variant group-hover:text-[#25D366]">
              WhatsApp
            </span>
          </a>

          {/* Email */}
          <a
            href={emailUrl}
            className="flex flex-col items-center gap-1.5 group cursor-pointer"
            title="Share via Email"
          >
            <div className="w-11 h-11 rounded-full bg-black/5 group-hover:bg-brand-primary/10 group-hover:text-brand-primary text-brand-on-surface-variant transition-all duration-300 flex items-center justify-center">
              <Mail className="w-4.5 h-4.5" />
            </div>
            <span className="font-sans text-[10px] font-semibold text-brand-on-surface-variant group-hover:text-brand-primary">
              Email
            </span>
          </a>

        </div>

        {/* Native Web Share API Button fallback */}
        {canWebShare && (
          <div className="mt-6 flex justify-center">
            <button
              onClick={handleWebShare}
              className="font-sans font-bold text-xs tracking-wider uppercase text-brand-primary hover:text-brand-secondary inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              Use System Share Dialog
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
