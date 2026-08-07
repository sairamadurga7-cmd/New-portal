import React from 'react';
import { Category, SentimentType } from '../types';
import {
  Globe,
  Cpu,
  Briefcase,
  Trophy,
  Film,
  HeartPulse,
  Atom,
  Flame,
  Clock,
  SlidersHorizontal,
} from 'lucide-react';

interface CategoryNavProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
  sortBy: 'latest' | 'trending' | 'popular';
  onChangeSortBy: (sort: 'latest' | 'trending' | 'popular') => void;
  sentimentFilter: 'All' | SentimentType;
  onChangeSentimentFilter: (sentiment: 'All' | SentimentType) => void;
  totalArticlesCount: number;
}

const CATEGORIES: { name: Category; icon: React.ReactNode }[] = [
  { name: 'All', icon: <Globe className="w-3.5 h-3.5" /> },
  { name: 'Top News', icon: <Flame className="w-3.5 h-3.5" /> },
  { name: 'Technology', icon: <Cpu className="w-3.5 h-3.5" /> },
  { name: 'Business', icon: <Briefcase className="w-3.5 h-3.5" /> },
  { name: 'Sports', icon: <Trophy className="w-3.5 h-3.5" /> },
  { name: 'Entertainment', icon: <Film className="w-3.5 h-3.5" /> },
  { name: 'Health', icon: <HeartPulse className="w-3.5 h-3.5" /> },
  { name: 'Science', icon: <Atom className="w-3.5 h-3.5" /> },
  { name: 'World', icon: <Globe className="w-3.5 h-3.5" /> },
];

export const CategoryNav: React.FC<CategoryNavProps> = ({
  activeCategory,
  onSelectCategory,
  sortBy,
  onChangeSortBy,
  sentimentFilter,
  onChangeSentimentFilter,
  totalArticlesCount,
}) => {
  return (
    <div className="bg-[#FAF8F5] dark:bg-[#0E1013] border-b-2 border-stone-900 dark:border-stone-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Category Editorial Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-0.5 scroll-smooth">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-serif uppercase tracking-wider font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 shadow-xs'
                    : 'bg-stone-100/70 dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800 border border-stone-300/60 dark:border-stone-800'
                }`}
              >
                {cat.icon}
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Filter Controls (Sort & Sentiment) */}
        <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-stone-300 dark:border-stone-800">
          <span className="text-xs font-serif italic text-stone-600 dark:text-stone-400 flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="font-bold font-sans text-stone-900 dark:text-stone-100">{totalArticlesCount}</span> Dispatches
          </span>

          {/* Sentiment Filter */}
          <div className="flex items-center gap-1.5">
            <label htmlFor="sentiment-select" className="sr-only">Filter by Sentiment</label>
            <select
              id="sentiment-select"
              value={sentimentFilter}
              onChange={(e) => onChangeSentimentFilter(e.target.value as 'All' | SentimentType)}
              className="text-xs font-serif bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-sm px-2 py-1 text-stone-800 dark:text-stone-200 focus:outline-none focus:ring-1 focus:ring-stone-900"
            >
              <option value="All">All Tones</option>
              <option value="Positive">Positive Outlook</option>
              <option value="Neutral">Balanced / Neutral</option>
              <option value="Negative">Critical / Alert</option>
            </select>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-1 bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 rounded-sm p-0.5">
            <button
              onClick={() => onChangeSortBy('latest')}
              className={`px-2 py-1 rounded-sm text-xs font-serif uppercase tracking-wider font-bold transition-colors flex items-center gap-1 cursor-pointer ${
                sortBy === 'latest'
                  ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
              title="Sort by latest publication"
            >
              <Clock className="w-3 h-3" />
              <span className="hidden sm:inline">Latest</span>
            </button>

            <button
              onClick={() => onChangeSortBy('trending')}
              className={`px-2 py-1 rounded-sm text-xs font-serif uppercase tracking-wider font-bold transition-colors flex items-center gap-1 cursor-pointer ${
                sortBy === 'trending'
                  ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
              title="Sort by trending wire"
            >
              <Flame className="w-3 h-3" />
              <span className="hidden sm:inline">Trending</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

