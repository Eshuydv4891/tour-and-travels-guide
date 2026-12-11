import React from 'react';

export default function LoadingSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="glass-card rounded-2xl overflow-hidden border border-slate-800 h-96 animate-pulse p-4 space-y-4">
          <div className="bg-slate-800 h-48 rounded-xl w-full" />
          <div className="h-6 bg-slate-800 rounded w-3/4" />
          <div className="h-4 bg-slate-800/60 rounded w-1/2" />
          <div className="space-y-2 pt-2">
            <div className="h-3 bg-slate-800/40 rounded w-full" />
            <div className="h-3 bg-slate-800/40 rounded w-5/6" />
          </div>
          <div className="h-10 bg-slate-800 rounded-xl w-full pt-4" />
        </div>
      ))}
    </div>
  );
}
