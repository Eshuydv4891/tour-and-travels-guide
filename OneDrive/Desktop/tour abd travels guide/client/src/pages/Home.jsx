import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';
import HeroSection from '../components/HeroSection';
import DestinationCard from '../components/DestinationCard';
import PackageCard from '../components/PackageCard';
import CategoryFilter from '../components/CategoryFilter';
import LoadingSkeleton from '../components/LoadingSkeleton';
import BookingModal from '../components/BookingModal';
import { Compass, Sparkles, MapPin, Package, ShieldCheck, Heart, Award, ArrowRight, Star, Quote } from 'lucide-react';

export default function Home() {
  const [destinations, setDestinations] = useState([]);
  const [packages, setPackages] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedBookingPkg, setSelectedBookingPkg] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [destRes, pkgRes] = await Promise.all([
          API.get(`/destinations?limit=6${activeCategory !== 'All' ? `&category=${activeCategory}` : ''}`),
          API.get('/packages')
        ]);
        setDestinations(destRes.data.destinations || []);
        setPackages(pkgRes.data.slice(0, 4) || []);
      } catch (error) {
        console.error('Error fetching home data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeCategory]);

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. HERO SECTION */}
      <HeroSection />

      {/* 2. CATEGORIES & FEATURED DESTINATIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Explore Destinations</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
              Top Tourist Destinations in India
            </h2>
            <p className="text-sm text-slate-400 mt-1">Handpicked tourist hubs from historical forts to snow hill stations.</p>
          </div>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-sm font-bold text-sky-400 hover:text-sky-300 transition-colors"
          >
            <span>View All 30+ Destinations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Dynamic Category Pill Filters */}
        <CategoryFilter
          activeCategory={activeCategory}
          onSelectCategory={(cat) => setActiveCategory(cat)}
        />

        {/* Destinations Grid */}
        {loading ? (
          <LoadingSkeleton count={6} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((dest) => (
              <DestinationCard key={dest._id} destination={dest} />
            ))}
          </div>
        )}
      </section>

      {/* 3. AI TRAVEL ASSISTANT TEASER BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative glass-panel rounded-3xl overflow-hidden p-8 sm:p-12 border border-emerald-500/30 bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 shadow-2xl">
          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
              <Sparkles className="w-4 h-4 animate-spin-slow" />
              <span>Smart AI Itinerary Generator</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              Plan Your Entire Trip in 30 Seconds with AI
            </h3>
            <p className="text-sm sm:text-base text-slate-300">
              Simply enter your destination, budget & days. Our intelligent AI Travel Assistant instantly designs custom itineraries, hotel suggestions & budget breakdowns tailored just for you!
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/ai-guide')}
                className="px-6 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-emerald-500/25 transition-all hover:scale-105"
              >
                <Sparkles className="w-4 h-4" />
                <span>Launch AI Travel Assistant</span>
              </button>
              <button
                onClick={() => navigate('/trip-planner')}
                className="px-6 py-3.5 rounded-full bg-slate-900 text-slate-200 border border-slate-700 hover:bg-slate-800 font-bold text-sm transition-all"
              >
                Custom Trip Planner
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TRENDING TRAVEL PACKAGES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Popular Packages</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
              Curated Travel Packages
            </h2>
            <p className="text-sm text-slate-400 mt-1">All-inclusive holiday packages with hotels, cabs & sightseeing included.</p>
          </div>
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors"
          >
            <span>View All Packages</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => (
            <PackageCard
              key={pkg._id}
              pkg={pkg}
              onBookClick={(p) => setSelectedBookingPkg(p)}
            />
          ))}
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">Why Tour & Travels Guide</span>
          <h2 className="text-3xl font-extrabold text-white">Created for Premium Travel Experiences</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-card p-8 rounded-3xl border border-slate-800 space-y-4 hover:border-sky-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">30+ Verified Indian Destinations</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Explore authentic travel insights, latitude coordinates, best visitation seasons, local food specials, and shopping tips.
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-slate-800 space-y-4 hover:border-emerald-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">AI Assistant & Dynamic Chatbot</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Get instant answers on budget calculations, romance getaways, winter retreats, and day-by-day itineraries.
            </p>
          </div>

          <div className="glass-card p-8 rounded-3xl border border-slate-800 space-y-4 hover:border-amber-500/40 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Seamless Booking & Favorites</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Book travel packages instantly, bookmark favorite destinations, and manage custom itineraries in your personal dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* 6. BOOKING MODAL */}
      {selectedBookingPkg && (
        <BookingModal
          packageData={selectedBookingPkg}
          onClose={() => setSelectedBookingPkg(null)}
        />
      )}

    </div>
  );
}
