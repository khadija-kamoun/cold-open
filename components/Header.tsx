import React from 'react';
import { Snowflake } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full py-8 px-4 flex flex-col items-center justify-center text-center">
      <div className="flex items-center gap-2 mb-4">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <Snowflake className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Cold Open</h1>
      </div>
      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">
        Instant Cold Openers, Based on LinkedIn
      </h2>
      <p className="text-slate-500 max-w-xl text-lg">
        Stop writing generic emails. Paste a LinkedIn URL and get 2 hyper-personalized opening lines in seconds.
      </p>
    </header>
  );
};
