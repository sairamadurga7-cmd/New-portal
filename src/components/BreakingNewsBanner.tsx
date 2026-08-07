import React, { useState, useEffect } from 'react';
import { Flame, ChevronRight, Sparkles, ChevronLeft } from 'lucide-react';
import { NewsArticle } from '../types';

interface BreakingNewsBannerProps {
  breakingArticles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
}

export const BreakingNewsBanner: React.FC<BreakingNewsBannerProps> = ({
  breakingArticles,
  onSelectArticle,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (breakingArticles.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % breakingArticles.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [breakingArticles.length]);

  if (!breakingArticles || breakingArticles.length === 0) return null;

  const currentArticle = breakingArticles[currentIndex];

  return (
    <div className="bg-stone-900 text-stone-100 dark:bg-stone-950 dark:text-stone-200 border-y border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-3 text-xs">
        {/* Left Badge */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-red-800 dark:bg-red-900 text-red-100 font-bold text-[10px] uppercase tracking-widest border border-red-700">
            <Flame className="w-3 h-3 fill-current text-amber-300" />
            WIRE BULLETIN
          </span>
          <span className="text-stone-400 font-serif italic text-[11px] hidden sm:inline">
            Story {currentIndex + 1} of {breakingArticles.length}
          </span>
        </div>

        {/* Ticker Article Title */}
        <div
          onClick={() => onSelectArticle(currentArticle)}
          className="flex-1 truncate cursor-pointer hover:text-amber-300 transition-colors flex items-center gap-2 group font-serif text-sm"
        >
          <span className="font-medium text-stone-100 group-hover:underline truncate">
            {currentArticle.title}
          </span>
          <span className="hidden md:inline-flex items-center gap-1 text-[10px] uppercase tracking-widest font-sans font-bold text-amber-300 bg-stone-800/80 px-2 py-0.5 rounded border border-stone-700 flex-shrink-0">
            <Sparkles className="w-3 h-3 text-amber-300" />
            AI Wire
          </span>
        </div>

        {/* Next / Prev Controls */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() =>
              setCurrentIndex((prev) => (prev - 1 + breakingArticles.length) % breakingArticles.length)
            }
            className="p-1 rounded hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
            aria-label="Previous breaking news"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % breakingArticles.length)}
            className="p-1 rounded hover:bg-stone-800 text-stone-400 hover:text-stone-100 transition-colors cursor-pointer"
            aria-label="Next breaking news"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

