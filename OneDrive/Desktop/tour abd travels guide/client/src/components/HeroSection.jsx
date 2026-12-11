import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Sparkles, Calendar, ArrowRight, ShieldCheck, Star, Compass } from 'lucide-react';

export default function HeroSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/destinations?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/destinations');
    }
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=2000"
          alt="Travel Destination"
          className="w-full h-full object-cover object-center scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/80" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-8">
        
        {/* Floating Tag Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-sky-500/30 text-sky-300 text-xs sm:text-sm font-medium shadow-lg shadow-sky-500/10">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-spin-slow" />
          <span>Next-Gen MERN Travel Assistant & Booking Platform</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight">
          Discover <span className="bg-gradient-to-r from-sky-400 via-blue-400 to-emerald-400 bg-clip-text text-transparent">Incredible Places</span> Around the World
        </h1>

        {/* Subheading */}
        <p className="max-w-2xl mx-auto text-base sm:text-xl text-slate-300 font-normal leading-relaxed">
          Plan your journey, discover amazing destinations and create unforgettable travel experiences.
        </p>

        {/* Dynamic Search Box Overlay */}
        <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
          <div className="glass-panel p-2.5 sm:p-3 rounded-2xl sm:rounded-full border border-slate-700/80 shadow-2xl flex flex-col sm:flex-row items-center gap-3">
            <div className="flex-1 flex items-center gap-3 px-4 w-full">
              <MapPin className="w-5 h-5 text-sky-400 shrink-0" />
              <input
                type="text"
                placeholder="Where do you want to travel? (e.g. Agra, Manali, Goa...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-white placeholder-slate-400 text-sm sm:text-base focus:outline-none py-2"
              />
            </div>
            
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl sm:rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-sky-500/30 transition-all hover:scale-105 active:scale-95 shrink-0"
            >
              <Search className="w-4 h-4" />
              <span>Search Destination</span>
            </button>
          </div>
        </form>

        {/* Call-to-Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={() => navigate('/destinations')}
            className="px-6 py-3 rounded-full bg-slate-900/90 border border-slate-700 hover:border-sky-500/60 text-white text-sm font-semibold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg"
          >
            <Compass className="w-4 h-4 text-sky-400" />
            Explore Destinations
          </button>
          <button
            onClick={() => navigate('/trip-planner')}
            className="px-6 py-3 rounded-full bg-slate-900/90 border border-slate-700 hover:border-orange-500/60 text-white text-sm font-semibold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg"
          >
            <Calendar className="w-4 h-4 text-orange-400" />
            Plan My Trip
          </button>
          <button
            onClick={() => navigate('/ai-guide')}
            className="px-6 py-3 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-sm font-semibold flex items-center gap-2 hover:bg-emerald-900/80 transition-all shadow-lg shadow-emerald-500/10"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Try AI Guide
          </button>
        </div>

        {/* Social Proof Stats */}
        <div className="pt-8 border-t border-slate-800/80 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="glass-card p-3 rounded-xl">
            <span className="block text-2xl font-extrabold text-white">30+</span>
            <span className="text-xs text-slate-400">Curated Destinations</span>
          </div>
          <div className="glass-card p-3 rounded-xl">
            <span className="block text-2xl font-extrabold text-sky-400">20+</span>
            <span className="text-xs text-slate-400">Custom Packages</span>
          </div>
          <div className="glass-card p-3 rounded-xl">
            <span className="block text-2xl font-extrabold text-emerald-400">4.9 ★</span>
            <span className="text-xs text-slate-400">Customer Rating</span>
          </div>
          <div className="glass-card p-3 rounded-xl">
            <span className="block text-2xl font-extrabold text-amber-400">100%</span>
            <span className="text-xs text-slate-400">Dynamic MERN APIs</span>
          </div>
        </div>

      </div>
    </div>
  );
}
