import React, { useState } from 'react';
import { Search, Sparkles, Linkedin } from 'lucide-react';
import { AppStatus } from '../types';

interface InputSectionProps {
  onGenerate: (url: string) => void;
  status: AppStatus;
}

export const InputSection: React.FC<InputSectionProps> = ({ onGenerate, status }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onGenerate(url);
    }
  };

  const isLoading = status === AppStatus.LOADING;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 mb-12">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Linkedin className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
        </div>
        <input
          type="url"
          className="block w-full pl-12 pr-40 py-4 bg-white border-2 border-slate-200 rounded-xl text-lg placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all shadow-sm"
          placeholder="https://www.linkedin.com/in/..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={isLoading}
          required
        />
        <button
          type="submit"
          disabled={isLoading || !url}
          className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-medium rounded-lg px-6 flex items-center gap-2 transition-all"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              <span>Generate</span>
            </>
          )}
        </button>
      </form>
      <div className="mt-3 flex items-center justify-center gap-2 text-sm text-slate-400">
        <Search className="w-3 h-3" />
        <span>Uses Google Search Grounding to find public profile data</span>
      </div>
    </div>
  );
};
