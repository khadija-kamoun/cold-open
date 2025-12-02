import React, { useState } from 'react';
import { Copy, Check, User, Briefcase, ExternalLink } from 'lucide-react';
import { GeneratedProfile } from '../types';

interface ResultCardProps {
  data: GeneratedProfile;
}

export const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  const [copied1, setCopied1] = useState(false);
  const [copied2, setCopied2] = useState(false);

  const copyToClipboard = (text: string, isOption1: boolean) => {
    navigator.clipboard.writeText(text);
    if (isOption1) {
      setCopied1(true);
      setTimeout(() => setCopied1(false), 2000);
    } else {
      setCopied2(true);
      setTimeout(() => setCopied2(false), 2000);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Profile Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Target Profile</h3>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center shrink-0">
            <User className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-slate-900">{data.name}</h4>
            <div className="flex items-center gap-2 text-slate-600 mt-1">
              <Briefcase className="w-4 h-4" />
              <span>{data.title} at <strong>{data.company}</strong></span>
            </div>
          </div>
        </div>
      </div>

      {/* Options */}
      <div className="grid gap-4">
        
        {/* Option 1 */}
        <div className="group relative bg-white hover:border-indigo-200 hover:shadow-md transition-all rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex justify-between items-start mb-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
              Option 1
            </span>
            <button
              onClick={() => copyToClipboard(data.option1, true)}
              className="text-slate-400 hover:text-indigo-600 transition-colors p-1"
              title="Copy to clipboard"
            >
              {copied1 ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
          <p className="text-lg text-slate-800 font-medium leading-relaxed">
            "{data.option1}"
          </p>
        </div>

        {/* Option 2 */}
        <div className="group relative bg-white hover:border-indigo-200 hover:shadow-md transition-all rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex justify-between items-start mb-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
              Option 2
            </span>
            <button
              onClick={() => copyToClipboard(data.option2, false)}
              className="text-slate-400 hover:text-emerald-600 transition-colors p-1"
              title="Copy to clipboard"
            >
              {copied2 ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
            </button>
          </div>
          <p className="text-lg text-slate-800 font-medium leading-relaxed">
            "{data.option2}"
          </p>
        </div>
      </div>

      {/* Sources (Grounding) */}
      {data.sources && data.sources.length > 0 && (
        <div className="mt-6 text-xs text-slate-400">
          <p className="font-semibold mb-2 uppercase tracking-wider">Information Sources:</p>
          <ul className="space-y-1">
            {data.sources.slice(0, 3).map((source, idx) => (
              <li key={idx}>
                <a href={source} target="_blank" rel="noreferrer" className="hover:text-indigo-500 hover:underline flex items-center gap-1 w-fit truncate max-w-full">
                  <ExternalLink className="w-3 h-3" />
                  {new URL(source).hostname}{new URL(source).pathname.slice(0, 20)}...
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
