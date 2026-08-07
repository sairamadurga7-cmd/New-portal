import React, { useState, useEffect, useRef } from 'react';
import { NewsArticle, AiSummaryResult, AskAiMessage } from '../types';
import {
  X,
  Sparkles,
  MessageSquare,
  BookOpen,
  Bookmark,
  Share2,
  Copy,
  Check,
  Send,
  Bot,
  User,
  Clock,
  RefreshCw,
  HelpCircle,
} from 'lucide-react';

interface ArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
  defaultTab?: 'read' | 'summary' | 'ask';
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  isBookmarked,
  onToggleBookmark,
  defaultTab = 'read',
}) => {
  const [activeTab, setActiveTab] = useState<'read' | 'summary' | 'ask'>(defaultTab);

  // AI Summary State
  const [summaryData, setSummaryData] = useState<AiSummaryResult | null>(null);
  const [loadingSummary, setLoadingSummary] = useState<boolean>(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  // Ask AI Chat State
  const [chatMessages, setChatMessages] = useState<AskAiMessage[]>([]);
  const [chatInput, setChatInput] = useState<string>('');
  const [loadingChat, setLoadingChat] = useState<boolean>(false);

  // Sentiment State
  const [sentimentData, setSentimentData] = useState<{
    sentiment: 'Positive' | 'Negative' | 'Neutral';
    score: number;
    explanation: string;
  } | null>(null);
  const [loadingSentiment, setLoadingSentiment] = useState<boolean>(false);

  // Copy state
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Sync tab on article change or defaultTab prop
  useEffect(() => {
    if (article) {
      setActiveTab(defaultTab);
      setSummaryData(null);
      setSummaryError(null);
      setChatMessages([
        {
          id: 'welcome',
          sender: 'ai',
          text: `Hello! I am NewsHub AI Editorial Desk. Ask me anything about "${article.title}" — I can explain background context, define technical terminology, or detail historical implications.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setSentimentData({
        sentiment: article.sentiment,
        score: article.sentimentScore,
        explanation: article.sentimentReason,
      });

      if (defaultTab === 'summary') {
        fetchAiSummary();
      }
    }
  }, [article?.id, defaultTab]);

  // Scroll chat to bottom
  useEffect(() => {
    if (activeTab === 'ask') {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, activeTab]);

  if (!article) return null;

  // Fetch AI Summary from Express server
  const fetchAiSummary = async () => {
    if (summaryData && summaryData.articleId === article.id) return;

    setLoadingSummary(true);
    setSummaryError(null);

    try {
      const res = await fetch('/api/ai/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: article.title,
          content: article.content,
          source: article.source,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate summary');
      }

      setSummaryData({
        articleId: article.id,
        bulletPoints: data.bulletPoints,
        keyTakeaway: data.keyTakeaway,
        readingTime: data.readingTime,
      });
    } catch (err: any) {
      console.error('Summary error:', err);
      setSummaryError(err.message || 'Unable to connect to AI summary service.');
    } finally {
      setLoadingSummary(false);
    }
  };

  // Handle Ask AI submit
  const handleSendMessage = async (textToSend?: string) => {
    const question = textToSend || chatInput.trim();
    if (!question || loadingChat) return;

    const userMsg: AskAiMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput('');
    setLoadingChat(true);

    try {
      const res = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          articleTitle: article.title,
          articleContent: article.content,
          userQuestion: question,
          chatHistory: chatMessages,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to get answer');
      }

      const aiMsg: AskAiMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setChatMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error('Ask AI error:', err);
      const errorMsg: AskAiMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'ai',
        text: 'Sorry, I ran into an error getting the answer. Please try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoadingChat(false);
    }
  };

  // Re-eval sentiment with AI
  const handleReevaluateSentiment = async () => {
    setLoadingSentiment(true);
    try {
      const res = await fetch('/api/ai/sentiment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: article.title,
          content: article.content,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSentimentData({
          sentiment: data.sentiment,
          score: data.score,
          explanation: data.explanation,
        });
      }
    } catch (err) {
      console.error('Sentiment calculation error:', err);
    } finally {
      setLoadingSentiment(false);
    }
  };

  const handleCopySummary = () => {
    if (!summaryData) return;
    const text = `Key Takeaway: ${summaryData.keyTakeaway}\n\nKey Points:\n` + summaryData.bulletPoints.map((p) => `• ${p}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-stone-950/80 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-[#FAF8F5] dark:bg-[#0E1013] border-2 border-stone-900 dark:border-stone-100 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Top Navigation Header */}
        <div className="px-4 py-3 bg-stone-100 dark:bg-stone-900 border-b-2 border-stone-900 dark:border-stone-100 flex items-center justify-between gap-3">
          {/* Tabs */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setActiveTab('read')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-serif uppercase tracking-wider font-bold transition-colors cursor-pointer ${
                activeTab === 'read'
                  ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Full Dispatch</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('summary');
                fetchAiSummary();
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-serif uppercase tracking-wider font-bold transition-colors cursor-pointer ${
                activeTab === 'summary'
                  ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>AI Executive Briefing</span>
            </button>

            <button
              onClick={() => setActiveTab('ask')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-serif uppercase tracking-wider font-bold transition-colors cursor-pointer ${
                activeTab === 'ask'
                  ? 'bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900'
                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-stone-500 dark:text-stone-300" />
              <span>Editorial Desk Chat</span>
            </button>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleBookmark(article.id)}
              className={`p-1.5 rounded-sm border transition-colors cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-600 text-stone-50 border-amber-700'
                  : 'bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border-stone-300 dark:border-stone-700'
              }`}
              title="Bookmark article"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={handleCopyLink}
              className="p-1.5 rounded-sm bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-300 transition-colors cursor-pointer"
              title="Share dispatch link"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-sm bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 hover:bg-rose-700 dark:hover:bg-rose-700 dark:hover:text-stone-50 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          {/* TAB 1: READ FULL ARTICLE */}
          {activeTab === 'read' && (
            <article className="space-y-6 max-w-3xl mx-auto">
              {/* Category & Source Metadata */}
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-serif border-b-2 border-stone-900 dark:border-stone-100 pb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-sm bg-stone-900 text-stone-50 dark:bg-stone-100 dark:text-stone-900 font-bold uppercase tracking-widest text-[10px]">
                    {article.category}
                  </span>
                  <span className="font-bold text-stone-900 dark:text-stone-100 uppercase tracking-wider">
                    {article.source}
                  </span>
                  {article.author && <span className="italic text-stone-600 dark:text-stone-400">by {article.author}</span>}
                </div>

                <div className="flex items-center gap-3 text-stone-600 dark:text-stone-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                  <span>•</span>
                  <span>{formattedDate}</span>
                </div>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl font-black font-serif-display text-stone-900 dark:text-stone-50 leading-tight">
                {article.title}
              </h1>

              {/* Hero Image */}
              <div className="relative border border-stone-300 dark:border-stone-800 bg-stone-200 dark:bg-stone-900">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-auto max-h-[420px] object-cover"
                />
                <div className="p-2 bg-stone-100 dark:bg-stone-900 text-stone-600 dark:text-stone-400 text-xs font-serif italic border-t border-stone-300 dark:border-stone-800">
                  Press Wire Photo / {article.source} Archive
                </div>
              </div>

              {/* AI Sentiment Bar Component */}
              <div className="p-4 bg-stone-100 dark:bg-stone-900/80 border border-stone-300 dark:border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-stone-600 dark:text-stone-400">
                        EDITORIAL TONE ANALYSIS:
                      </span>
                      <span className="font-bold font-serif text-xs text-stone-900 dark:text-stone-100">
                        {sentimentData?.sentiment} ({sentimentData?.score}% Confidence)
                      </span>
                    </div>
                    <p className="text-xs text-stone-700 dark:text-stone-300 mt-0.5 font-sans">
                      {sentimentData?.explanation}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleReevaluateSentiment}
                  disabled={loadingSentiment}
                  className="px-2.5 py-1 rounded-sm text-xs font-serif font-bold uppercase tracking-wider bg-stone-200 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:bg-stone-300 transition-colors flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingSentiment ? 'animate-spin' : ''}`} />
                  Re-evaluate
                </button>
              </div>

              {/* Main Article Body Text with Drop Cap on First Paragraph */}
              <div className="prose dark:prose-invert max-w-none text-stone-900 dark:text-stone-200 leading-relaxed text-base sm:text-lg font-serif space-y-4">
                {article.content.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} className={idx === 0 ? 'editorial-dropcap' : ''}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Article Tags */}
              <div className="pt-4 border-t border-stone-300 dark:border-stone-800 flex flex-wrap items-center gap-2">
                <span className="text-xs font-serif font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">Topical Index:</span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-sm text-xs font-serif bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </article>
          )}

          {/* TAB 2: AI BULLET SUMMARY */}
          {activeTab === 'summary' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="flex items-center justify-between pb-4 border-b-2 border-stone-900 dark:border-stone-100">
                <div>
                  <h2 className="text-xl font-black font-serif-display text-stone-900 dark:text-stone-50 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-600" />
                    Executive Intelligence Briefing
                  </h2>
                  <p className="text-xs font-serif italic text-stone-600 dark:text-stone-400">
                    Condensed into key points by Gemini AI cross-dispatch synthesis
                  </p>
                </div>

                {summaryData && (
                  <button
                    onClick={handleCopySummary}
                    className="px-3 py-1 rounded-sm bg-stone-900 hover:bg-amber-900 text-stone-50 text-xs font-serif font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedSummary ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedSummary ? 'Copied' : 'Copy Brief'}
                  </button>
                )}
              </div>

              {loadingSummary && (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-3">
                  <div className="p-3 rounded-sm bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 animate-spin">
                    <Sparkles className="w-6 h-6 text-amber-600" />
                  </div>
                  <p className="text-sm font-serif italic text-stone-700 dark:text-stone-300">
                    Synthesizing wire story into concise editorial bullet points...
                  </p>
                </div>
              )}

              {summaryError && (
                <div className="p-4 bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200 text-sm flex items-start gap-3">
                  <X className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-serif font-bold">Unable to generate briefing</p>
                    <p className="text-xs opacity-90">{summaryError}</p>
                    <button
                      onClick={fetchAiSummary}
                      className="mt-2 px-3 py-1 rounded-sm bg-rose-700 text-white text-xs font-serif uppercase tracking-wider font-bold cursor-pointer"
                    >
                      Retry Synthesis
                    </button>
                  </div>
                </div>
              )}

              {!loadingSummary && summaryData && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Key Takeaway Card */}
                  <div className="p-5 bg-stone-900 text-stone-50 border-2 border-stone-800">
                    <span className="text-[10px] font-serif font-bold uppercase tracking-widest text-amber-300">
                      LEAD EDITORIAL TAKEAWAY
                    </span>
                    <p className="text-lg font-serif italic mt-1 leading-snug">
                      "{summaryData.keyTakeaway}"
                    </p>
                  </div>

                  {/* Bullet Points List */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-serif font-bold text-stone-900 dark:text-stone-100 uppercase tracking-widest border-b border-stone-300 dark:border-stone-800 pb-1">
                      Key Highlights
                    </h3>
                    <ul className="space-y-3">
                      {summaryData.bulletPoints.map((bullet, idx) => (
                        <li
                          key={idx}
                          className="p-4 bg-[#FCFBF9] dark:bg-[#121418] border border-stone-300 dark:border-stone-800 flex items-start gap-3"
                        >
                          <span className="flex-shrink-0 w-6 h-6 rounded-sm bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 text-xs font-serif font-bold flex items-center justify-center mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="text-sm text-stone-900 dark:text-stone-100 font-sans leading-relaxed">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: ASK AI CHAT */}
          {activeTab === 'ask' && (
            <div className="flex flex-col h-[520px] max-w-3xl mx-auto">
              {/* Chat Title */}
              <div className="pb-3 mb-3 border-b-2 border-stone-900 dark:border-stone-100 flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold font-serif-display text-stone-900 dark:text-stone-100 flex items-center gap-2">
                    <Bot className="w-5 h-5 text-stone-800 dark:text-stone-200" />
                    Editorial Desk Inquiry
                  </h2>
                  <p className="text-xs font-serif italic text-stone-600 dark:text-stone-400">
                    Ask questions or request historical background regarding this story
                  </p>
                </div>
              </div>

              {/* Quick Preset Prompts */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 mb-3">
                <span className="text-xs font-serif font-bold text-stone-500 flex items-center gap-1 flex-shrink-0">
                  <HelpCircle className="w-3.5 h-3.5" /> Direct Prompts:
                </span>
                {[
                  "Explain this article simply",
                  'What are the key implications?',
                  'Who are the main figures involved?',
                  'What is the historical context?',
                ].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => handleSendMessage(prompt)}
                    disabled={loadingChat}
                    className="px-2.5 py-1 rounded-sm text-xs font-serif uppercase tracking-wider font-semibold bg-stone-200 dark:bg-stone-800 text-stone-800 dark:text-stone-200 border border-stone-300 dark:border-stone-700 hover:bg-stone-300 transition-colors whitespace-nowrap cursor-pointer flex-shrink-0"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Chat Messages Container */}
              <div className="flex-1 overflow-y-auto space-y-3 p-4 bg-[#FCFBF9] dark:bg-[#121418] border border-stone-300 dark:border-stone-800">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    {msg.sender === 'ai' && (
                      <div className="p-1 rounded-sm bg-stone-900 text-stone-50 flex-shrink-0 mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] p-3 text-xs sm:text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-stone-900 text-stone-50 font-sans'
                          : 'bg-stone-100 dark:bg-stone-900 text-stone-900 dark:text-stone-100 border border-stone-300 dark:border-stone-800 font-serif'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                      <span
                        className={`block text-[10px] mt-1 text-right font-mono ${
                          msg.sender === 'user' ? 'text-stone-400' : 'text-stone-500'
                        }`}
                      >
                        {msg.timestamp}
                      </span>
                    </div>

                    {msg.sender === 'user' && (
                      <div className="p-1 rounded-sm bg-amber-800 text-stone-50 flex-shrink-0 mt-0.5">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}

                {loadingChat && (
                  <div className="flex items-center gap-2 p-3 bg-stone-100 dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-xs font-serif italic text-stone-600">
                    <Bot className="w-4 h-4 text-stone-800 animate-spin" />
                    <span>Editorial desk is formulating an answer...</span>
                  </div>
                )}
                <div ref={chatBottomRef} />
              </div>

              {/* Chat Input Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="mt-3 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Inquire with the editorial desk..."
                  className="flex-1 px-3 py-2 text-xs sm:text-sm bg-stone-50 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 text-stone-900 dark:text-stone-100 placeholder-stone-500 font-serif focus:outline-none focus:ring-1 focus:ring-stone-900"
                  disabled={loadingChat}
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim() || loadingChat}
                  className="px-4 py-2 bg-stone-900 hover:bg-amber-900 dark:bg-stone-100 dark:hover:bg-amber-100 text-stone-50 dark:text-stone-900 font-serif font-bold uppercase tracking-wider text-xs flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <span>Submit</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

