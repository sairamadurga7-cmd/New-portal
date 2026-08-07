import React from 'react';
import { NewsArticle } from '../types';
import { Flame, Sparkles, Hash, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface TrendingSidebarProps {
  trendingArticles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  allTags: string[];
  activeTag?: string;
  onSelectTag: (tag: string) => void;
}

export const TrendingSidebar: React.FC<TrendingSidebarProps> = ({
  trendingArticles,
  onSelectArticle,
  allTags,
  activeTag,
  onSelectTag,
}) => {
  return (
    <aside className="space-y-6">
      {/* Trending News Section */}
      <div className="bg-[#FCFBF9] dark:bg-[#121418] border border-stone-300 dark:border-stone-800 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4 pb-2 border-b-2 border-stone-900 dark:border-stone-100">
          <div className="flex items-center gap-2">
            <div className="p-1 rounded-sm bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300">
              <Flame className="w-4 h-4 fill-current" />
            </div>
            <h3 className="text-base font-bold font-serif uppercase tracking-wider text-stone-900 dark:text-stone-50">
              Most Read
            </h3>
          </div>
          <span className="text-[10px] font-serif font-bold uppercase tracking-widest px-2 py-0.5 rounded-sm bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
            Realtime
          </span>
        </div>

        <div className="space-y-3.5 divide-y divide-stone-200/80 dark:divide-stone-800">
          {trendingArticles.slice(0, 5).map((article, index) => (
            <div
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className="group flex items-start gap-3 pt-3.5 first:pt-0 cursor-pointer"
            >
              <span className="text-xl font-black font-serif text-amber-800 dark:text-amber-400 flex-shrink-0 w-5">
                0{index + 1}
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 text-[10px] font-serif uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                  <span className="font-bold text-stone-800 dark:text-stone-200 truncate">
                    {article.category}
                  </span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <h4 className="text-xs font-bold font-serif-display text-stone-900 dark:text-stone-100 group-hover:text-amber-800 dark:group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h4>
              </div>

              <ArrowUpRight className="w-3.5 h-3.5 text-stone-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>

      {/* AI Daily Briefing Box */}
      <div className="bg-stone-900 text-stone-100 dark:bg-stone-950 p-5 border-2 border-stone-800 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-1.5 text-amber-300 text-[10px] font-serif font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            Editorial AI Briefing
          </div>
          <h4 className="text-base font-bold font-serif-display mb-2 leading-tight text-stone-50">
            Today's Global Executive Takeaway
          </h4>
          <p className="text-xs text-stone-300 leading-relaxed mb-3 font-serif italic">
            Synthesized by Gemini AI from cross-verified wire dispatches.
          </p>

          <div className="space-y-2 text-xs text-stone-200 bg-stone-800/80 p-3 rounded-sm border border-stone-700">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>Clean energy storage & quantum advancements dominate technological reports.</span>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>Global economic settlement protocols easing international business friction.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Popular Tags Cloud */}
      <div className="bg-[#FCFBF9] dark:bg-[#121418] border border-stone-300 dark:border-stone-800 p-5 shadow-xs">
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-stone-200 dark:border-stone-800">
          <Hash className="w-4 h-4 text-stone-800 dark:text-stone-200" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 dark:text-stone-100 font-serif">
            Topical Index
          </h3>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {allTags.map((tag) => {
            const isSelected = activeTag === tag;
            return (
              <button
                key={tag}
                onClick={() => onSelectTag(isSelected ? '' : tag)}
                className={`px-2 py-1 rounded-sm text-[11px] font-serif uppercase tracking-wider font-semibold transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 border-stone-900'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border-stone-300 dark:border-stone-700 hover:bg-stone-200 dark:hover:bg-stone-700'
                }`}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

