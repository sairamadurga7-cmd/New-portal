export type Category = 
  | 'All'
  | 'Top News'
  | 'Technology'
  | 'Business'
  | 'Sports'
  | 'Entertainment'
  | 'Health'
  | 'Science'
  | 'World';

export type SentimentType = 'Positive' | 'Negative' | 'Neutral';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: Category;
  source: string;
  sourceUrl?: string;
  author?: string;
  publishedAt: string;
  imageUrl: string;
  readTime: string;
  trending?: boolean;
  breaking?: boolean;
  sentiment: SentimentType;
  sentimentScore: number; // 0 - 100
  sentimentReason: string;
  tags: string[];
}

export interface AiSummaryResult {
  articleId: string;
  bulletPoints: string[];
  keyTakeaway: string;
  readingTime?: string;
}

export interface AskAiMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export interface NewsFilter {
  category: Category;
  searchQuery: string;
  sortBy: 'latest' | 'trending' | 'popular';
  bookmarkOnly: boolean;
  sentimentFilter?: 'All' | SentimentType;
}
