import React, { useState, useEffect, useMemo } from 'react';
import { Category, NewsArticle, SentimentType } from './types';
import { INITIAL_NEWS_ARTICLES } from './data/mockNews';
import { Header } from './components/Header';
import { BreakingNewsBanner } from './components/BreakingNewsBanner';
import { CategoryNav } from './components/CategoryNav';
import { NewsCard } from './components/NewsCard';
import { TrendingSidebar } from './components/TrendingSidebar';
import { ArticleModal } from './components/ArticleModal';
import { GenerateNewsModal } from './components/GenerateNewsModal';
import { Footer } from './components/Footer';
import { AboutModal, ContactModal, PrivacyModal } from './components/FooterModals';
import { SearchX, Sparkles, RefreshCw } from 'lucide-react';

export default function App() {
  // Articles state
  const [articles, setArticles] = useState<NewsArticle[]>(() => {
    const saved = localStorage.getItem('newshub_articles');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_NEWS_ARTICLES;
      }
    }
    return INITIAL_NEWS_ARTICLES;
  });

  // Bookmarks state
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('newshub_bookmarks');
    return saved ? JSON.parse(saved) : ['news-1', 'news-5'];
  });

  // Theme state
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('newshub_theme');
    if (saved !== null) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Filters state
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'latest' | 'trending' | 'popular'>('latest');
  const [sentimentFilter, setSentimentFilter] = useState<'All' | SentimentType>('All');
  const [bookmarkOnly, setBookmarkOnly] = useState<boolean>(false);
  const [activeTag, setActiveTag] = useState<string>('');

  // Modals state
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [defaultModalTab, setDefaultModalTab] = useState<'read' | 'summary' | 'ask'>('read');
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState<boolean>(false);
  const [activeFooterModal, setActiveFooterModal] = useState<'about' | 'contact' | 'privacy' | null>(null);

  // Sync articles to localStorage
  useEffect(() => {
    localStorage.setItem('newshub_articles', JSON.stringify(articles));
  }, [articles]);

  // Sync bookmarks
  useEffect(() => {
    localStorage.setItem('newshub_bookmarks', JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  // Sync theme
  useEffect(() => {
    localStorage.setItem('newshub_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Toggle bookmark function
  const handleToggleBookmark = (articleId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [...prev, articleId]
    );
  };

  // Open modal for article
  const handleSelectArticle = (article: NewsArticle, defaultTab: 'read' | 'summary' | 'ask' = 'read') => {
    setSelectedArticle(article);
    setDefaultModalTab(defaultTab);
  };

  // Handle new AI generated article
  const handleArticleGenerated = (newArticle: NewsArticle) => {
    setArticles((prev) => [newArticle, ...prev]);
    setSelectedArticle(newArticle);
    setDefaultModalTab('read');
  };

  // Extract all unique tags
  const allTags = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((a) => a.tags.forEach((t) => set.add(t)));
    return Array.from(set).slice(0, 12);
  }, [articles]);

  // Filter and sort articles
  const filteredArticles = useMemo(() => {
    return articles
      .filter((article) => {
        // Category filter
        if (activeCategory !== 'All' && article.category !== activeCategory) {
          return false;
        }

        // Bookmark filter
        if (bookmarkOnly && !bookmarkedIds.includes(article.id)) {
          return false;
        }

        // Sentiment filter
        if (sentimentFilter !== 'All' && article.sentiment !== sentimentFilter) {
          return false;
        }

        // Tag filter
        if (activeTag && !article.tags.includes(activeTag)) {
          return false;
        }

        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = article.title.toLowerCase().includes(q);
          const matchSummary = article.summary.toLowerCase().includes(q);
          const matchSource = article.source.toLowerCase().includes(q);
          const matchCategory = article.category.toLowerCase().includes(q);
          const matchTags = article.tags.some((t) => t.toLowerCase().includes(q));
          if (!matchTitle && !matchSummary && !matchSource && !matchCategory && !matchTags) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'trending') {
          return (b.trending ? 1 : 0) - (a.trending ? 1 : 0);
        }
        // Default latest
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      });
  }, [articles, activeCategory, bookmarkOnly, bookmarkedIds, sentimentFilter, activeTag, searchQuery, sortBy]);

  // Breaking news list
  const breakingArticles = useMemo(() => {
    return articles.filter((a) => a.breaking || a.trending);
  }, [articles]);

  // Trending sidebar articles
  const trendingArticles = useMemo(() => {
    return [...articles].sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0));
  }, [articles]);

  // Featured article (first item if available)
  const featuredArticle = filteredArticles.length > 0 ? filteredArticles[0] : null;
  const remainingArticles = filteredArticles.length > 0 ? filteredArticles.slice(1) : [];

  return (
    <div className="min-h-screen bg-[#FAF8F5] dark:bg-[#0E1013] text-stone-900 dark:text-stone-100 font-sans transition-colors duration-200 flex flex-col">
      {/* Header Bar */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        bookmarkCount={bookmarkedIds.length}
        bookmarkOnly={bookmarkOnly}
        onToggleBookmarkOnly={() => setBookmarkOnly((prev) => !prev)}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        onOpenGenerateModal={() => setIsGenerateModalOpen(true)}
        activeCategory={activeCategory}
      />

      {/* Breaking News Ticker */}
      <BreakingNewsBanner
        breakingArticles={breakingArticles}
        onSelectArticle={(article) => handleSelectArticle(article, 'read')}
      />

      {/* Category Navigation Bar */}
      <CategoryNav
        activeCategory={activeCategory}
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setBookmarkOnly(false);
        }}
        sortBy={sortBy}
        onChangeSortBy={setSortBy}
        sentimentFilter={sentimentFilter}
        onChangeSentimentFilter={setSentimentFilter}
        totalArticlesCount={filteredArticles.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Active Tag or Search Indicator Bar */}
        {(activeTag || bookmarkOnly || searchQuery) && (
          <div className="mb-6 p-3 bg-stone-100 dark:bg-stone-900 border-2 border-stone-900 dark:border-stone-100 flex items-center justify-between gap-2 text-xs font-serif">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">Active Editorial Filters:</span>
              {bookmarkOnly && (
                <span className="px-2.5 py-1 bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 font-bold uppercase tracking-wider">
                  Saved Dispatches
                </span>
              )}
              {activeTag && (
                <span className="px-2.5 py-1 bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 font-bold uppercase tracking-wider">
                  #{activeTag}
                </span>
              )}
              {searchQuery && (
                <span className="px-2.5 py-1 bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 font-bold uppercase tracking-wider border border-amber-300">
                  Wire Query: "{searchQuery}"
                </span>
              )}
            </div>

            <button
              onClick={() => {
                setSearchQuery('');
                setBookmarkOnly(false);
                setActiveTag('');
                setActiveCategory('All');
                setSentimentFilter('All');
              }}
              className="text-stone-900 dark:text-stone-100 font-bold uppercase tracking-wider hover:underline cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* Empty Search / Filter State */}
        {filteredArticles.length === 0 ? (
          <div className="py-16 text-center bg-[#FCFBF9] dark:bg-[#121418] border-2 border-stone-900 dark:border-stone-100 p-8 shadow-xs max-w-lg mx-auto">
            <SearchX className="w-12 h-12 text-stone-400 mx-auto mb-4" />
            <h3 className="text-xl font-bold font-serif-display text-stone-900 dark:text-stone-50 mb-2">
              No Dispatches Found
            </h3>
            <p className="text-xs text-stone-600 dark:text-stone-400 mb-6 leading-relaxed font-serif italic">
              We couldn't locate any stories matching your query or active column criteria.
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setSearchQuery('');
                  setBookmarkOnly(false);
                  setActiveTag('');
                  setActiveCategory('All');
                  setSentimentFilter('All');
                }}
                className="px-4 py-2 bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 font-serif font-bold uppercase tracking-wider text-xs flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset Desk Search
              </button>
              <button
                onClick={() => setIsGenerateModalOpen(true)}
                className="px-4 py-2 bg-amber-800 text-stone-50 font-serif font-bold uppercase tracking-wider text-xs flex items-center gap-2 shadow-xs cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                Generate AI News
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Left 3 Columns: Featured & Main Article Grid */}
            <div className="lg:col-span-3 space-y-8">
              {/* Featured Article Hero Card */}
              {featuredArticle && !searchQuery && activeCategory === 'All' && !bookmarkOnly && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b-2 border-stone-900 dark:border-stone-100 pb-1">
                    <h2 className="text-sm font-bold font-serif uppercase tracking-widest text-stone-900 dark:text-stone-100 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 bg-amber-700"></span>
                      Front Page Story
                    </h2>
                  </div>
                  <NewsCard
                    article={featuredArticle}
                    isBookmarked={bookmarkedIds.includes(featuredArticle.id)}
                    onToggleBookmark={handleToggleBookmark}
                    onSelectArticle={handleSelectArticle}
                    featured={true}
                  />
                </div>
              )}

              {/* Main News Articles Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-stone-300 dark:border-stone-800 pb-1">
                  <h2 className="text-xs font-serif font-bold uppercase tracking-widest text-stone-700 dark:text-stone-300">
                    {activeCategory === 'All' ? 'Latest Wire Dispatches' : `${activeCategory} Desk`}
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {(featuredArticle && !searchQuery && activeCategory === 'All' && !bookmarkOnly
                    ? remainingArticles
                    : filteredArticles
                  ).map((article) => (
                    <NewsCard
                      key={article.id}
                      article={article}
                      isBookmarked={bookmarkedIds.includes(article.id)}
                      onToggleBookmark={handleToggleBookmark}
                      onSelectArticle={handleSelectArticle}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Trending Sidebar */}
            <div className="lg:col-span-1">
              <TrendingSidebar
                trendingArticles={trendingArticles}
                onSelectArticle={(article) => handleSelectArticle(article, 'read')}
                allTags={allTags}
                activeTag={activeTag}
                onSelectTag={setActiveTag}
              />
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={(cat) => {
          setActiveCategory(cat);
          setBookmarkOnly(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAbout={() => setActiveFooterModal('about')}
        onOpenContact={() => setActiveFooterModal('contact')}
        onOpenPrivacy={() => setActiveFooterModal('privacy')}
      />

      {/* Article Reader / AI Summary / Ask AI Modal */}
      {selectedArticle && (
        <ArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
          isBookmarked={bookmarkedIds.includes(selectedArticle.id)}
          onToggleBookmark={handleToggleBookmark}
          defaultTab={defaultModalTab}
        />
      )}

      {/* Custom AI News Generator Modal */}
      {isGenerateModalOpen && (
        <GenerateNewsModal
          onClose={() => setIsGenerateModalOpen(false)}
          onArticleGenerated={handleArticleGenerated}
        />
      )}

      {/* Footer Modals */}
      {activeFooterModal === 'about' && <AboutModal onClose={() => setActiveFooterModal(null)} />}
      {activeFooterModal === 'contact' && <ContactModal onClose={() => setActiveFooterModal(null)} />}
      {activeFooterModal === 'privacy' && <PrivacyModal onClose={() => setActiveFooterModal(null)} />}
    </div>
  );
}
