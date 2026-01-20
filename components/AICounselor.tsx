
import React, { useState } from 'react';
import { getCollegeInsights } from '../services/geminiService';
import { AIResponse } from '../types';

const AICounselor: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIResponse | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const insights = await getCollegeInsights(query);
    setResult(insights);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-2xl p-6 text-white shadow-2xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
          <svg className="w-7 h-7 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-bold">AI College Counselor</h2>
          <p className="text-indigo-200 text-sm">Real-time data on fees, rankings, and admission guides.</p>
        </div>
      </div>

      <form onSubmit={handleSearch} className="mb-8">
        <div className="relative">
          <input
            type="text"
            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-5 pr-32 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-slate-400"
            placeholder="e.g., Best Engineering colleges in Pune with low fees?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 bg-indigo-500 hover:bg-indigo-600 px-6 rounded-lg font-semibold transition-colors disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Ask AI'}
          </button>
        </div>
      </form>

      {result && (
        <div className="bg-white/5 rounded-xl p-6 border border-white/10 animate-fade-in">
          <div className="prose prose-invert max-w-none text-slate-200">
             <div dangerouslySetInnerHTML={{ __html: result.text.replace(/\n/g, '<br/>') }} />
          </div>
          
          {result.sources.length > 0 && (
            <div className="mt-8 pt-6 border-t border-white/10">
              <h4 className="text-sm font-bold text-indigo-300 uppercase tracking-wider mb-3">Sources</h4>
              <div className="flex flex-wrap gap-2">
                {result.sources.map((source, i) => (
                  <a 
                    key={i} 
                    href={source.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full text-indigo-200 transition-colors flex items-center gap-1"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    {source.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!result && !loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
          {['Top 10 Medical Colleges NIRF 2024', 'IIT Bombay hostel fee structure', 'Admission process for DU CUET', 'Best Private B.Tech in Karnataka'].map((hint) => (
            <button
              key={hint}
              onClick={() => setQuery(hint)}
              className="text-left bg-white/5 hover:bg-white/10 p-3 rounded-lg text-sm text-slate-300 transition-colors border border-white/5"
            >
              "{hint}"
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default AICounselor;
