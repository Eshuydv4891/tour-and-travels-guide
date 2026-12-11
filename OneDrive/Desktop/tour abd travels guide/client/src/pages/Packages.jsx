import React, { useState, useEffect } from 'react';
import API from '../services/api';
import PackageCard from '../components/PackageCard';
import BookingModal from '../components/BookingModal';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { Package, Search, Filter, Tag, CheckCircle } from 'lucide-react';

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(35000);
  const [loading, setLoading] = useState(true);
  const [selectedBookingPkg, setSelectedBookingPkg] = useState(null);

  useEffect(() => {
    const fetchPackages = async () => {
      setLoading(true);
      try {
        let url = `/packages?maxPrice=${maxPrice}`;
        if (search) url += `&search=${encodeURIComponent(search)}`;
        if (category && category !== 'All') url += `&category=${encodeURIComponent(category)}`;

        const { data } = await API.get(url);
        setPackages(data || []);
      } catch (error) {
        console.error('Error loading packages:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, [search, category, maxPrice]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-400">All-Inclusive Travel</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
          Tour & Holiday Packages
        </h1>
        <p className="text-sm sm:text-base text-slate-400">
          Book pre-planned tour packages complete with hotels, cabs, sightseeing, and day-wise itineraries.
        </p>
      </div>

      {/* Filter Control Box */}
      <div className="glass-panel p-5 rounded-3xl border border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        {/* Search */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search packages (e.g. Agra Heritage, Manali...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 text-white placeholder-slate-500 text-sm pl-11 pr-4 py-3 rounded-2xl border border-slate-800 focus:outline-none focus:border-amber-500"
          />
        </div>

        {/* Category Selector */}
        <div className="bg-slate-950 px-4 py-2.5 rounded-2xl border border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-400 mr-2">Category:</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-transparent text-white text-xs font-semibold focus:outline-none cursor-pointer w-full"
          >
            <option value="All" className="bg-slate-900">All Categories</option>
            <option value="Historical" className="bg-slate-900">Historical</option>
            <option value="Hill Stations" className="bg-slate-900">Hill Stations</option>
            <option value="Beaches" className="bg-slate-900">Beaches</option>
            <option value="Religious" className="bg-slate-900">Religious</option>
            <option value="Adventure" className="bg-slate-900">Adventure</option>
          </select>
        </div>

        {/* Max Price Slider */}
        <div className="bg-slate-950 px-4 py-2.5 rounded-2xl border border-slate-800 flex flex-col justify-center">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Max Price:</span>
            <span className="text-amber-400 font-bold">₹{maxPrice.toLocaleString('en-IN')}</span>
          </div>
          <input
            type="range"
            min="5000"
            max="35000"
            step="2500"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full accent-amber-500 cursor-pointer"
          />
        </div>

      </div>

      {/* Packages Grid */}
      {loading ? (
        <LoadingSkeleton count={4} />
      ) : packages.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center space-y-4">
          <Package className="w-12 h-12 text-slate-600 mx-auto" />
          <h3 className="text-xl font-bold text-white">No Travel Packages Found</h3>
          <p className="text-sm text-slate-400">Try adjusting your budget slider or category filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <PackageCard
              key={pkg._id}
              pkg={pkg}
              onBookClick={(p) => setSelectedBookingPkg(p)}
            />
          ))}
        </div>
      )}

      {/* Booking Modal */}
      {selectedBookingPkg && (
        <BookingModal
          packageData={selectedBookingPkg}
          onClose={() => setSelectedBookingPkg(null)}
        />
      )}

    </div>
  );
}
