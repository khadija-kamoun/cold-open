import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { ResultCard } from './components/ResultCard';
import { LeadMagnet } from './components/LeadMagnet';
import { generateColdOpeners } from './services/geminiService';
import { AppStatus, GeneratedProfile } from './types';
import { AlertCircle } from 'lucide-react';

export default function App() {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [data, setData] = useState<GeneratedProfile | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (url: string) => {
    setStatus(AppStatus.LOADING);
    setError(null);
    setData(null);

    try {
      const result = await generateColdOpeners(url);
      setData(result);
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Failed to generate openers. Please check the URL and try again.");
      setStatus(AppStatus.ERROR);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900">
      <Header />
      
      <main className="flex-grow flex flex-col items-center">
        <InputSection onGenerate={handleGenerate} status={status} />

        {status === AppStatus.ERROR && (
          <div className="w-full max-w-2xl px-4 mb-8 animate-in fade-in slide-in-from-top-2">
            <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl flex items-center gap-3">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <p>{error}</p>
            </div>
          </div>
        )}

        {status === AppStatus.SUCCESS && data && (
          <>
            <ResultCard data={data} />
            <LeadMagnet />
          </>
        )}
      </main>

      <footer className="py-6 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} Cold Open. Powered by Gemini.</p>
      </footer>
    </div>
  );
}
