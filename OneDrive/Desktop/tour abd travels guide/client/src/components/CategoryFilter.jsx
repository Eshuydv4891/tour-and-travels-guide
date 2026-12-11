import React from 'react';
import { Landmark, Mountain, Palmtree, Church, Compass, Flame, Layers } from 'lucide-react';

export default function CategoryFilter({ activeCategory, onSelectCategory }) {
  const categories = [
    { name: 'All', icon: Layers },
    { name: 'Historical', icon: Landmark },
    { name: 'Hill Stations', icon: Mountain },
    { name: 'Beaches', icon: Palmtree },
    { name: 'Religious', icon: Church },
    { name: 'Wildlife', icon: Compass },
    { name: 'Adventure', icon: Flame }
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
      {categories.map((cat) => {
        const Icon = cat.icon;
        const selected = activeCategory === cat.name;

        return (
          <button
            key={cat.name}
            onClick={() => onSelectCategory(cat.name)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selected
                ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 scale-105'
                : 'glass-card text-slate-300 hover:text-white hover:border-slate-700'
            }`}
          >
            <Icon className={`w-3.5 h-3.5 ${selected ? 'text-white' : 'text-sky-400'}`} />
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}
