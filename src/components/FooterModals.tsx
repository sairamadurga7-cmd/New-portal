import React, { useState } from 'react';
import { X, Mail, ShieldCheck, Info, Send, CheckCircle } from 'lucide-react';

interface ModalProps {
  onClose: () => void;
}

export const AboutModal: React.FC<ModalProps> = ({ onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
    <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 relative">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 rounded-xl bg-blue-600 text-white shadow-md">
          <Info className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
          About NewsHub AI
        </h3>
      </div>

      <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          <strong>NewsHub AI</strong> is an advanced, AI-powered global news platform built to deliver verified, concise, and objective journalism in real-time.
        </p>
        <p>
          Leveraging Google Gemini 3.6 Flash, NewsHub AI provides instant 3-5 bullet point summaries, intelligent Q&A chat for every article, and sentiment analysis to help readers stay informed without information overload.
        </p>
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium text-slate-800 dark:text-slate-200">
          ✨ Core Features: Verified reporting across 8 categories, AI Bullet Summaries, Ask AI Article Companion, Sentiment Gauges, and Save for Later.
        </div>
      </div>
    </div>
  </div>
);

export const ContactModal: React.FC<ModalProps> = ({ onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-blue-600 text-white shadow-md">
            <Mail className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
            Contact Editorial Team
          </h3>
        </div>

        {submitted ? (
          <div className="py-8 text-center space-y-3">
            <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto" />
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              Thank You for Reaching Out!
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your message has been received. Our editorial team will get back to you shortly.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-xl"
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 text-xs sm:text-sm">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                Message / Press Tip
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message or news inquiry..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const PrivacyModal: React.FC<ModalProps> = ({ onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
    <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 relative">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 rounded-xl bg-blue-600 text-white shadow-md">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold font-serif text-slate-900 dark:text-white">
          Privacy Policy
        </h3>
      </div>

      <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          NewsHub AI respects your privacy. All bookmarking preferences and theme selections are stored locally on your device via standard client storage.
        </p>
        <p>
          We do not sell, rent, or share personal user data. AI queries made via the "Ask AI" companion or "AI Summary" are processed securely using server-side Gemini API endpoints without retaining personal identifiers.
        </p>
        <p className="text-[11px] text-slate-400">
          Last updated: August 2026 • NewsHub AI Media Group
        </p>
      </div>
    </div>
  </div>
);
