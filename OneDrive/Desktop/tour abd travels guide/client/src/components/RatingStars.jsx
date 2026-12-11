import React from 'react';
import { Star } from 'lucide-react';

export default function RatingStars({ rating = 5, maxRating = 5, size = 'sm' }) {
  const iconSize = size === 'lg' ? 'w-5 h-5' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <div className="flex items-center gap-1 text-amber-400">
      {[...Array(maxRating)].map((_, i) => (
        <Star
          key={i}
          className={`${iconSize} ${
            i < Math.floor(rating) ? 'fill-current' : 'text-slate-700'
          }`}
        />
      ))}
    </div>
  );
}
