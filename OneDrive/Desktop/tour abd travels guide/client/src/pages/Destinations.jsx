import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../services/api';
import DestinationCard from '../components/DestinationCard';
import CategoryFilter from '../components/CategoryFilter';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { Search, Filter, SlidersHorizontal, MapPin, IndianRupee, Star, ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Destinations() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [budget, setBudget] = useState(searchParams.get('budget') || 40000);
  const [rating, setRating] = useState(searchParams.get('rating') || 0);
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || 'featured');
  const [page, setPage] = useState(1);

  const [destinations, setDestinations] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalDestinations, setTotalDestinations] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchDestinations = async () => {
    setLoading(true);
    try {
      let url = `/destinations?page=${page}&limit=9`;
      if (searchQuery) url += `&search=${encodeURIComponent(searchQuery)}`;
      if (category && category !== 'All') url += `&category=${encodeURIComponent(category)}`;
      if (budget) url += `&budget=${budget}`;
      if (rating > 0) url += `&rating=${rating}`;
      if (sortBy) url += `&sortBy=${sortBy}`;

      const { data } = await API.get(url);
      setDestinations(data.destinations || []);
      setTotalPages(data.pages || 1);
      setTotalDestinations(data.total || 0);
    } catch (error) {
      console.error('Error fetching destinations:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, [searchQuery, category, budget, rating, sortBy, page]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setCategory('All');
    setBudget(40000);
    setRating(0);
    setSortBy('featured');
    setPage(1);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Explore India</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
          Discover Tourist Destinations
        </h1>
        <p className="text-sm sm:text-base text-slate-400">
          Search and filter across {totalDestinations} handpicked Indian destinations by location, category, budget & rating.
        </p>
      </div>

      {/* Main Filter & Search Bar */}
      <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          
          {/* Search Input */}
          <div className="md:col-span-2 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search destination, city, state (e.g. Agra, Manali, Goa...)"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              className="w-full bg-slate-950 text-white placeholder-slate-500 text-sm pl-11 pr-4 py-3 rounded-2xl border border-slate-800 focus:outline-none focus:border-sky-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-3.5 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Budget Range Filter */}
          <div className="bg-slate-950 px-4 py-2.5 rounded-2xl border border-slate-800 flex flex-col justify-center">
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Max Budget:</span>
              <span className="text-sky-400 font-bold">₹{Number(budget).toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="5000"
              max="40000"
              step="2500"
              value={budget}
              onChange={(e) => {
                setBudget(e.target.value);
                setPage(1);
              }}
              className="w-full accent-sky-500 cursor-pointer"
            />
          </div>

          {/* Sort By Dropdown */}
          <div className="bg-slate-950 px-4 py-2.5 rounded-2xl border border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-400 shrink-0 mr-2">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-white text-xs font-semibold focus:outline-none cursor-pointer w-full"
            >
              <option value="featured" className="bg-slate-900">Featured & Popular</option>
              <option value="rating" className="bg-slate-900">Highest Rating</option>
              <option value="price_asc" className="bg-slate-900">Budget: Low to High</option>
              <option value="price_desc" className="bg-slate-900">Budget: High to Low</option>
              <option value="name" className="bg-slate-900">Name (A - Z)</option>
            </select>
          </div>

        </div>

        {/* Categories Bar */}
        <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <CategoryFilter
            activeCategory={category}
            onSelectCategory={(cat) => {
              setCategory(cat);
              setPage(1);
            }}
          />

          <button
            onClick={handleClearFilters}
            className="text-xs font-semibold text-rose-400 hover:text-rose-300 flex items-center gap-1 shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            Reset All Filters
          </button>
        </div>
      </div>

      {/* Results Count Bar */}
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span>Showing <strong className="text-white">{destinations.length}</strong> of <strong className="text-white">{totalDestinations}</strong> destinations</span>
        {category !== 'All' && <span className="bg-sky-500/20 text-sky-300 px-3 py-1 rounded-full border border-sky-500/30 font-medium">Category: {category}</span>}
      </div>

      {/* Destinations Grid */}
      {loading ? (
        <LoadingSkeleton count={9} />
      ) : destinations.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-4">
          <MapPin className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-xl font-bold text-white">No Destinations Found</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            We couldn't find any destinations matching your search parameters. Try clearing your filters or searching for another city!
          </p>
          <button
            onClick={handleClearFilters}
            className="px-6 py-2.5 rounded-full bg-sky-600 text-white text-xs font-bold shadow-lg"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <DestinationCard key={dest._id} destination={dest} />
          ))}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="p-2.5 rounded-xl bg-slate-900 text-slate-300 disabled:opacity-40 hover:bg-slate-800 transition-colors border border-slate-800"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-sm font-semibold text-slate-300">
            Page <strong className="text-white">{page}</strong> of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="p-2.5 rounded-xl bg-slate-900 text-slate-300 disabled:opacity-40 hover:bg-slate-800 transition-colors border border-slate-800"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

    </div>
  );
}
