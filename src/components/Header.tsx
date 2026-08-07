import React, { useState, useEffect } from 'react';
import {
  Newspaper,
  Search,
  Sparkles,
  Bookmark,
  Sun,
  Moon,
  Clock,
  Globe2,
} from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  bookmarkCount: number;
  bookmarkOnly: boolean;
  onToggleBookmarkOnly: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenGenerateModal: () => void;
  activeCategory: string;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  bookmarkCount,
  bookmarkOnly,
  onToggleBookmarkOnly,
  isDarkMode,
  onToggleDarkMode,
  onOpenGenerateModal,
}) => {
  const [timeString, setTimeString] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 dark:bg-[#0E1013]/95 backdrop-blur-md border-b border-stone-300 dark:border-stone-800 transition-colors duration-200">
      {/* Top Editorial Utility & Dateline Ribbon */}
      <div className="border-b border-stone-200 dark:border-stone-800/80 bg-stone-100/60 dark:bg-stone-900/40 py-1.5 px-4 text-[11px] uppercase tracking-widest text-stone-600 dark:text-stone-400 font-semibold">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          {/* Left: Dateline & Edition */}
          <div className="flex items-center gap-3">
            <span className="font-serif italic font-normal normal-case text-stone-700 dark:text-stone-300">
              {timeString || 'Thursday, August 6, 2026'}
            </span>
            <span className="text-stone-300 dark:text-stone-700">•</span>
            <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse"></span>
              Live Gemini AI Synthesis
            </span>
          </div>

          {/* Right: Global Edition & AI Reporter Trigger */}
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline flex items-center gap-1 font-serif text-stone-500 dark:text-stone-400">
              <Globe2 className="w-3 h-3 text-stone-500" />
              Vol. CXXVI No. 42,108
            </span>
            <button
              onClick={onOpenGenerateModal}
              className="flex items-center gap-1.5 px-3 py-1 rounded-sm bg-stone-900 dark:bg-stone-100 hover:bg-amber-900 dark:hover:bg-amber-100 text-stone-50 dark:text-stone-900 text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
              title="Generate AI News Article on any topic"
            >
              <Sparkles className="w-3 h-3 text-amber-400 dark:text-amber-600" />
              Generate AI Article
            </button>
          </div>
        </div>
      </div>

      {/* Main Newspaper Masthead */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Left / Center Masthead Title */}
          <div
            className="flex flex-col items-center md:items-start cursor-pointer group"
            onClick={() => onSearchChange('')}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-sm bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900">
                <Newspaper className="w-6 h-6" />
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-stone-900 dark:text-stone-50 font-serif-display uppercase">
                NewsHub <span className="italic font-serif font-normal text-amber-700 dark:text-amber-400 lowercase">ai</span>
              </h1>
            </div>
            <p className="mt-1 text-xs font-serif italic text-stone-600 dark:text-stone-400 tracking-wide text-center md:text-left">
              The Daily AI Intelligence Chronicle — Concise, Verified Global Journalism
            </p>
          </div>

          {/* Search Bar & Desktop Quick Actions */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Search Box */}
            <div className="relative flex-1 md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search headlines, topics..."
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-sm border border-stone-300 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-900 dark:focus:ring-stone-100 transition-all font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Saved Bookmarks Button */}
            <button
              onClick={onToggleBookmarkOnly}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-sm text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                bookmarkOnly
                  ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 border-stone-900 dark:border-stone-100'
                  : 'bg-stone-100/80 dark:bg-stone-900 text-stone-800 dark:text-stone-200 border-stone-300 dark:border-stone-700 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${bookmarkOnly ? 'fill-current' : ''}`} />
              <span>Saved</span>
              {bookmarkCount > 0 && (
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${bookmarkOnly ? 'bg-amber-500 text-stone-900' : 'bg-stone-800 text-stone-100 dark:bg-stone-200 dark:text-stone-900'}`}>
                  {bookmarkCount}
                </span>
              )}
            </button>

            {/* Theme Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-sm border border-stone-300 dark:border-stone-700 bg-stone-100 dark:bg-stone-900 text-stone-800 dark:text-stone-200 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors cursor-pointer"
              title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-stone-700" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
