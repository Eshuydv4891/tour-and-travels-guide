import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-4">
      <div className="w-20 h-20 rounded-3xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
        <Compass className="w-10 h-10 animate-spin-slow" />
      </div>
      <h1 className="text-6xl font-extrabold text-white">404</h1>
      <h2 className="text-2xl font-bold text-slate-300">Page Not Found</h2>
      <p className="text-sm text-slate-400 max-w-sm">
        Looks like you've wandered off the travel path! The page you are looking for doesn't exist.
      </p>
      <Link to="/" className="px-6 py-3 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center gap-2 shadow-lg">
        <Home className="w-4 h-4" />
        <span>Return to Homepage</span>
      </Link>
    </div>
  );
}
