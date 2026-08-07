import React, { useState } from 'react';
import { NewsArticle } from '../types';
import {
  Bookmark,
  Sparkles,
  MessageSquare,
  Clock,
  ArrowRight,
  TrendingUp,
  Share2,
  Check,
} from 'lucide-react';

interface NewsCardProps {
  article: NewsArticle;
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
  onSelectArticle: (article: NewsArticle, defaultTab?: 'read' | 'summary' | 'ask') => void;
  featured?: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({
  article,
  isBookmarked,
  onToggleBookmark,
  onSelectArticle,
  featured = false,
}) => {
  const [copied, setCopied] = useState(false);

  const getSentimentBadge = () => {
    switch (article.sentiment) {
      case 'Positive':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider bg-emerald-100/80 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
            Positive Outlook ({article.sentimentScore}%)
          </span>
        );
      case 'Negative':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider bg-rose-100/80 dark:bg-rose-950/80 text-rose-900 dark:text-rose-300 border border-rose-300 dark:border-rose-800">
            Critical Wire ({article.sentimentScore}%)
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-300 dark:border-stone-700">
            Balanced ({article.sentimentScore}%)
          </span>
        );
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  if (featured) {
    return (
      <div className="group relative bg-[#FCFBF9] dark:bg-[#121418] border-2 border-stone-900 dark:border-stone-200 transition-all duration-300 flex flex-col lg:flex-row shadow-sm">
        {/* Article Image */}
        <div className="lg:w-3/5 relative overflow-hidden aspect-video lg:aspect-auto border-b lg:border-b-0 lg:border-r border-stone-300 dark:border-stone-800">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-sm text-[10px] font-serif uppercase tracking-widest font-extrabold bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 shadow-sm">
              {article.category}
            </span>
            {article.trending && (
              <span className="px-2.5 py-1 rounded-sm text-[10px] font-serif uppercase tracking-widest font-extrabold bg-amber-700 text-stone-50 flex items-center gap-1 shadow-sm">
                <TrendingUp className="w-3 h-3 text-amber-300" />
                LEAD STORY
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(article.id);
            }}
            className={`absolute top-3 right-3 p-2 rounded-sm transition-transform active:scale-95 cursor-pointer border ${
              isBookmarked
                ? 'bg-amber-600 text-stone-50 border-amber-700'
                : 'bg-stone-900/80 text-stone-100 border-stone-700 hover:bg-stone-900'
            }`}
            aria-label="Save Article"
          >
            <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Content Section */}
        <div className="lg:w-2/5 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs font-serif text-stone-600 dark:text-stone-400 mb-2.5 gap-2 border-b border-stone-200 dark:border-stone-800 pb-2">
              <span className="font-bold text-stone-900 dark:text-stone-100 uppercase tracking-wider text-[11px]">{article.source}</span>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {article.readTime}
                </span>
                <span>•</span>
                <span>{formattedDate}</span>
              </div>
            </div>

            <h2
              onClick={() => onSelectArticle(article, 'read')}
              className="text-2xl lg:text-3xl font-black font-serif-display text-stone-900 dark:text-stone-50 group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors cursor-pointer leading-tight mb-3"
            >
              {article.title}
            </h2>

            <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 line-clamp-3 mb-4 leading-relaxed font-sans">
              {article.summary}
            </p>

            <div className="mb-4">{getSentimentBadge()}</div>
          </div>

          {/* Action Bar */}
          <div className="pt-3 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <button
                onClick={() => onSelectArticle(article, 'summary')}
                className="px-2.5 py-1 rounded-sm text-xs font-serif font-bold uppercase tracking-wider bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800 hover:bg-amber-200 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                AI Briefing
              </button>
              <button
                onClick={() => onSelectArticle(article, 'ask')}
                className="px-2.5 py-1 rounded-sm text-xs font-serif font-bold uppercase tracking-wider bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-stone-600 dark:text-stone-300" />
                Ask AI
              </button>
            </div>

            <button
              onClick={() => onSelectArticle(article, 'read')}
              className="px-3.5 py-1 rounded-sm bg-stone-900 hover:bg-amber-900 dark:bg-stone-100 dark:hover:bg-amber-100 text-stone-50 dark:text-stone-900 font-serif font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors ml-auto cursor-pointer"
            >
              Read Article
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-[#FCFBF9] dark:bg-[#121418] border border-stone-300/80 dark:border-stone-800 hover:border-stone-900 dark:hover:border-stone-100 transition-all duration-200 flex flex-col justify-between shadow-xs">
      <div>
        {/* Card Header Image */}
        <div className="relative aspect-video overflow-hidden bg-stone-200 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800">
          <img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute top-2.5 left-2.5 flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-sm text-[10px] font-serif font-bold uppercase tracking-widest bg-stone-900/90 text-stone-50">
              {article.category}
            </span>
            {article.trending && (
              <span className="px-2 py-0.5 rounded-sm text-[10px] font-serif font-bold uppercase tracking-widest bg-amber-700 text-stone-50 flex items-center gap-1">
                <TrendingUp className="w-3 h-3 text-amber-300" />
                Hot
              </span>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(article.id);
            }}
            className={`absolute top-2.5 right-2.5 p-1.5 rounded-sm transition-all active:scale-90 cursor-pointer border ${
              isBookmarked
                ? 'bg-amber-600 text-stone-50 border-amber-700'
                : 'bg-stone-900/80 text-stone-100 border-stone-700 hover:bg-stone-900'
            }`}
            aria-label="Bookmark article"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Card Body */}
        <div className="p-4">
          <div className="flex items-center justify-between text-[11px] font-serif text-stone-600 dark:text-stone-400 mb-2 border-b border-stone-200/80 dark:border-stone-800 pb-1.5">
            <span className="font-bold text-stone-900 dark:text-stone-200 uppercase tracking-wider truncate max-w-[140px]">
              {article.source}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-stone-400" />
              {article.readTime}
            </span>
          </div>

          <h3
            onClick={() => onSelectArticle(article, 'read')}
            className="text-lg font-bold font-serif-display text-stone-900 dark:text-stone-50 group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors cursor-pointer line-clamp-2 leading-snug mb-2"
          >
            {article.title}
          </h3>

          <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed font-sans mb-3">
            {article.summary}
          </p>

          <div className="mb-2">{getSentimentBadge()}</div>
        </div>
      </div>

      {/* Card Footer Action Bar */}
      <div className="p-4 pt-2 border-t border-stone-200/80 dark:border-stone-800/80 mt-auto flex items-center justify-between gap-1.5 bg-stone-50/50 dark:bg-stone-900/30">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => onSelectArticle(article, 'summary')}
            className="px-2 py-0.5 rounded-sm text-[10px] font-serif font-bold uppercase tracking-wider bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-800 hover:bg-amber-200 transition-colors flex items-center gap-1 cursor-pointer"
            title="Summarize with AI into bullet points"
          >
            <Sparkles className="w-3 h-3 text-amber-600" />
            AI Summary
          </button>
          <button
            onClick={() => onSelectArticle(article, 'ask')}
            className="p-1 rounded-sm text-xs bg-stone-200/70 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 transition-colors cursor-pointer"
            title="Ask questions to AI"
          >
            <MessageSquare className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleShare}
            className="p-1 rounded-sm text-xs bg-stone-200/70 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300 transition-colors cursor-pointer"
            title="Share article"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
          </button>
        </div>

        <button
          onClick={() => onSelectArticle(article, 'read')}
          className="px-2.5 py-0.5 rounded-sm bg-stone-900 hover:bg-amber-900 dark:bg-stone-100 dark:hover:bg-amber-100 text-stone-50 dark:text-stone-900 font-serif font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer"
        >
          Read
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};

