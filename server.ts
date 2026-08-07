import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini AI Client on the server side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// API Routes
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 1. AI Article Summarizer Endpoint (3-5 simple bullet points)
app.post('/api/ai/summarize', async (req, res) => {
  try {
    const { title, content, source } = req.body;

    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'Gemini API key is missing on the server. Please ensure GEMINI_API_KEY is configured in Secrets.',
      });
    }

    const prompt = `You are NewsHub AI's senior news editor.
Please summarize the following news article into 3 to 5 clear, easy-to-understand bullet points for a general reader.
Also provide a 1-sentence Key Takeaway summary.

Article Title: "${title}"
Source: "${source || 'News Source'}"
Article Content:
${content}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You summarize news articles accurately in simple, readable English.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bulletPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '3 to 5 simple, bullet-point summaries of the news story.',
            },
            keyTakeaway: {
              type: Type.STRING,
              description: '1 sentence high-impact key takeaway.',
            },
            readingTime: {
              type: Type.STRING,
              description: 'Estimated reading time, e.g. "2 min read".',
            },
          },
          required: ['bulletPoints', 'keyTakeaway'],
        },
      },
    });

    const text = response.text || '{}';
    const parsedData = JSON.parse(text);

    return res.json({
      bulletPoints: parsedData.bulletPoints || [
        'Main development reported in article.',
        'Key stakeholders and impact highlighted.',
        'Future steps and timeline noted.',
      ],
      keyTakeaway: parsedData.keyTakeaway || 'Key development summarized from article.',
      readingTime: parsedData.readingTime || '2 min read',
    });
  } catch (err: any) {
    console.error('Error in /api/ai/summarize:', err);
    return res.status(500).json({
      error: 'Failed to generate AI summary',
      details: err?.message || String(err),
    });
  }
});

// 2. Ask AI Endpoint (Q&A about selected article)
app.post('/api/ai/ask', async (req, res) => {
  try {
    const { articleTitle, articleContent, userQuestion, chatHistory } = req.body;

    if (!articleTitle || !userQuestion) {
      return res.status(400).json({ error: 'Article title and user question are required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'Gemini API key is missing on the server.',
      });
    }

    const historyContext = Array.isArray(chatHistory)
      ? chatHistory
          .slice(-6)
          .map((m: any) => `${m.sender === 'user' ? 'User' : 'NewsHub AI'}: ${m.text}`)
          .join('\n')
      : '';

    const prompt = `You are NewsHub AI Assistant, an expert news companion.
The user is reading the news article titled: "${articleTitle}".

Article Text:
${articleContent || 'Content unavailable.'}

${historyContext ? `Previous Chat Context:\n${historyContext}\n` : ''}

User Question: "${userQuestion}"

Instructions:
1. Provide a clear, friendly, and objective answer in simple English.
2. Rely directly on the provided news article when relevant.
3. If the user asks for context outside the article (e.g. background history, simplified jargon explanations, real-world impact), provide helpful and accurate general knowledge clearly.
4. Keep the length concise (2 to 4 paragraphs or structured bullet points).
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        systemInstruction: 'You are a friendly, intelligent news assistant who answers questions simply and accurately based on news articles.',
      },
    });

    const answer = response.text || 'I apologize, but I could not formulate an answer right now. Please try rephrasing your question.';

    return res.json({ answer });
  } catch (err: any) {
    console.error('Error in /api/ai/ask:', err);
    return res.status(500).json({
      error: 'Failed to get answer from AI',
      details: err?.message || String(err),
    });
  }
});

// 3. Sentiment Analysis Endpoint
app.post('/api/ai/sentiment', async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title) {
      return res.status(400).json({ error: 'Title is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'Gemini API key is missing on the server.',
      });
    }

    const prompt = `Analyze the tone and economic/social impact of this news article to determine overall sentiment.

Title: "${title}"
Content snippet: "${(content || '').substring(0, 1000)}"

Respond with:
- sentiment: "Positive", "Negative", or "Neutral"
- score: confidence integer between 0 and 100
- explanation: concise 1-sentence reason why.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: {
              type: Type.STRING,
              description: 'One of Positive, Negative, Neutral',
            },
            score: {
              type: Type.INTEGER,
              description: 'Confidence score from 0 to 100',
            },
            explanation: {
              type: Type.STRING,
              description: 'Short 1-sentence reason for sentiment rating.',
            },
          },
          required: ['sentiment', 'score', 'explanation'],
        },
      },
    });

    const text = response.text || '{}';
    const parsedData = JSON.parse(text);

    return res.json({
      sentiment: ['Positive', 'Negative', 'Neutral'].includes(parsedData.sentiment)
        ? parsedData.sentiment
        : 'Neutral',
      score: typeof parsedData.score === 'number' ? parsedData.score : 75,
      explanation: parsedData.explanation || 'Evaluated based on current article wording and reported outcomes.',
    });
  } catch (err: any) {
    console.error('Error in /api/ai/sentiment:', err);
    return res.status(500).json({
      error: 'Failed to calculate sentiment',
      details: err?.message || String(err),
    });
  }
});

// 4. Custom AI Breaking News Generator Endpoint
app.post('/api/ai/generate-news', async (req, res) => {
  try {
    const { topic, category } = req.body;

    if (!topic) {
      return res.status(400).json({ error: 'Topic parameter is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: 'Gemini API key is missing on the server.',
      });
    }

    const prompt = `Generate a complete, highly realistic breaking news article about the following topic: "${topic}".
Category preference: "${category || 'Top News'}".

Return structured JSON with:
- title: Catchy, news headline
- summary: 1-2 sentence lead summary
- content: 3-4 realistic paragraphs of detailed news report
- category: one of 'Top News', 'Technology', 'Business', 'Sports', 'Entertainment', 'Health', 'Science', 'World'
- source: believable press agency or magazine name (e.g. 'TechPulse Global', 'Reuters AI', 'Science Horizon', 'World Press Wire')
- author: realistic journalist name
- readTime: e.g. '3 min read'
- sentiment: 'Positive', 'Negative', or 'Neutral'
- sentimentScore: integer 0 to 100
- sentimentReason: 1 sentence reason
- tags: array of 3-4 string tags
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            content: { type: Type.STRING },
            category: { type: Type.STRING },
            source: { type: Type.STRING },
            author: { type: Type.STRING },
            readTime: { type: Type.STRING },
            sentiment: { type: Type.STRING },
            sentimentScore: { type: Type.INTEGER },
            sentimentReason: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['title', 'summary', 'content', 'category', 'source', 'sentiment'],
        },
      },
    });

    const parsedData = JSON.parse(response.text || '{}');

    // Default image placeholder selection based on category
    const categoryImages: Record<string, string> = {
      Technology: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      Business: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
      Science: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=1200&q=80',
      Health: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
      Sports: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
      Entertainment: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
      World: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
      'Top News': 'https://images.unsplash.com/photo-1504386106331-3e4e71712b38?auto=format&fit=crop&w=1200&q=80',
    };

    const imageUrl = categoryImages[parsedData.category] || categoryImages['Top News'];

    const article = {
      id: `ai-gen-${Date.now()}`,
      title: parsedData.title,
      summary: parsedData.summary,
      content: parsedData.content,
      category: parsedData.category || category || 'Top News',
      source: parsedData.source || 'NewsHub AI Wire',
      author: parsedData.author || 'AI Correspondent',
      publishedAt: new Date().toISOString(),
      imageUrl,
      readTime: parsedData.readTime || '3 min read',
      trending: true,
      breaking: true,
      sentiment: ['Positive', 'Negative', 'Neutral'].includes(parsedData.sentiment)
        ? parsedData.sentiment
        : 'Positive',
      sentimentScore: parsedData.sentimentScore || 85,
      sentimentReason: parsedData.sentimentReason || 'Generated based on current events analysis.',
      tags: parsedData.tags || ['AI Generated', 'Breaking', topic],
    };

    return res.json({ article });
  } catch (err: any) {
    console.error('Error in /api/ai/generate-news:', err);
    return res.status(500).json({
      error: 'Failed to generate custom news article',
      details: err?.message || String(err),
    });
  }
});

// Start Express and Vite server setup
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NewsHub AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
