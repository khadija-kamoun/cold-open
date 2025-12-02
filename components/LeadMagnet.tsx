import React, { useState } from 'react';
import { ArrowRight, FileText, CheckCircle2 } from 'lucide-react';

export const LeadMagnet: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setEmail('');
    }, 800);
  };

  if (submitted) {
    return (
      <div className="w-full max-w-2xl mx-auto px-4 mt-12 mb-20 animate-in fade-in zoom-in duration-300">
        <div className="bg-green-50 border border-green-100 rounded-xl p-8 text-center">
          <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-green-900 mb-2">You're all set!</h3>
          <p className="text-green-700">The Notion template with 10 scripts is on its way to your inbox.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4 mt-12 mb-20">
      <div className="bg-slate-900 rounded-2xl p-8 md:p-10 relative overflow-hidden shadow-xl">
        {/* Decor element */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
             <div className="p-2 bg-indigo-500/20 rounded-lg">
                <FileText className="w-6 h-6 text-indigo-400" />
             </div>
             <span className="text-indigo-300 font-semibold tracking-wide text-sm uppercase">Free Resource</span>
          </div>
          
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Want 10 more high-converting scripts?
          </h3>
          <p className="text-slate-400 mb-8 max-w-lg">
            Get our internal Notion template with 10 battle-tested cold DM frameworks that have generated over $500k in pipeline.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white/10 border border-white/10 text-white placeholder:text-slate-500 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white/20 transition-all"
              required
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <span>Send me the template</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
          <p className="mt-4 text-xs text-slate-500">
            No spam. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </div>
  );
};
