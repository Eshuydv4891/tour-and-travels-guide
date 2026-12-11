import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import BookingModal from '../components/BookingModal';
import RatingStars from '../components/RatingStars';
import { 
  Clock, 
  MapPin, 
  CheckCircle2, 
  XCircle, 
  Hotel, 
  Bus, 
  Utensils, 
  ShieldCheck, 
  Tag, 
  Star, 
  Calendar, 
  ArrowLeft 
} from 'lucide-react';

export default function PackageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pkg, setPkg] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [activeDay, setActiveDay] = useState(1);

  useEffect(() => {
    const fetchPackage = async () => {
      setLoading(true);
      try {
        const { data } = await API.get(`/packages/${id}`);
        setPkg(data);
      } catch (error) {
        console.error('Error fetching package detail:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPackage();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-400 text-sm">Loading package details...</p>
      </div>
    );
  }

  if (!pkg) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Package Not Found</h2>
        <Link to="/packages" className="px-6 py-2 bg-amber-600 text-white rounded-full text-sm inline-block">
          Back to Packages
        </Link>
      </div>
    );
  }

  const coverImg = pkg.images && pkg.images[0] 
    ? pkg.images[0] 
    : 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&q=80&w=1200';

  const hasDiscount = pkg.discountPrice && pkg.discountPrice < pkg.price;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Back Button */}
      <Link to="/packages" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Packages</span>
      </Link>

      {/* Hero Header Banner */}
      <div className="relative rounded-3xl overflow-hidden min-h-[50vh] flex items-end p-6 sm:p-10 border border-slate-800 shadow-2xl">
        <img
          src={coverImg}
          alt={pkg.name}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

        <div className="relative z-10 w-full flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 backdrop-blur-md border border-amber-500/40 text-amber-300 text-xs font-bold">
                {pkg.duration}
              </span>
              <div className="flex items-center gap-1 bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-amber-500/30 text-amber-300 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                <span>{pkg.rating || 4.9}</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              {pkg.name}
            </h1>
            
            <p className="text-slate-300 text-sm font-medium flex items-center gap-2">
              <MapPin className="w-4 h-4 text-sky-400" />
              <span>Destination: {pkg.destinationName}</span>
            </p>
          </div>

          {/* Pricing & Booking CTA */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-700/80 flex items-center gap-6 shrink-0">
            <div>
              <span className="text-[11px] text-slate-400 block">Package Price</span>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-white">
                  ₹{(pkg.discountPrice || pkg.price).toLocaleString('en-IN')}
                </span>
                {hasDiscount && (
                  <span className="text-xs text-slate-500 line-through">
                    ₹{pkg.price.toLocaleString('en-IN')}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={() => setShowBookingModal(true)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-extrabold text-sm shadow-lg shadow-amber-500/30 transition-all hover:scale-105"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Itinerary Accordion & Inclusions */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Day-Wise Interactive Itinerary */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-amber-400" />
              <span>Day-Wise Tour Itinerary</span>
            </h2>

            <div className="space-y-4">
              {pkg.itinerary?.map((dayItem) => {
                const isOpen = activeDay === dayItem.day;
                return (
                  <div
                    key={dayItem.day}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? 'bg-slate-900/90 border-amber-500/40 p-5'
                        : 'bg-slate-950/60 border-slate-800 p-4 hover:border-slate-700'
                    }`}
                  >
                    <button
                      onClick={() => setActiveDay(isOpen ? null : dayItem.day)}
                      className="w-full flex items-center justify-between text-left font-bold text-slate-100"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 text-xs font-bold flex items-center justify-center border border-amber-500/30">
                          Day {dayItem.day}
                        </span>
                        <span className="text-sm sm:text-base">{dayItem.title}</span>
                      </div>
                      <span className="text-xs text-amber-400">{isOpen ? '− Hide' : '+ View'}</span>
                    </button>

                    {isOpen && (
                      <div className="mt-4 pt-4 border-t border-slate-800/80 space-y-3 text-xs sm:text-sm text-slate-300">
                        <p className="leading-relaxed">{dayItem.description}</p>
                        {dayItem.activities && (
                          <div className="space-y-1 pt-2">
                            <span className="font-bold text-xs uppercase tracking-wider text-slate-400 block">Activities & Sightseeing:</span>
                            <ul className="space-y-1 pl-4 list-disc text-slate-300">
                              {dayItem.activities.map((act, i) => (
                                <li key={i}>{act}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Included vs Excluded Services */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-emerald-400 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Included Services</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {pkg.includedServices?.map((inc, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-base font-bold text-rose-400 flex items-center gap-2">
                <XCircle className="w-5 h-5" />
                <span>Excluded Services</span>
              </h3>
              <ul className="space-y-2 text-xs text-slate-300">
                {pkg.excludedServices?.map((exc, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        {/* Right Sidebar: Stay & Cancellation details */}
        <div className="space-y-6">
          
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Hotel className="w-5 h-5 text-sky-400" />
              <span>Hotel & Transport Info</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-400 block font-semibold">Accommodations:</span>
                <span className="text-white font-bold">{pkg.hotel}</span>
              </div>
              <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-400 block font-semibold">Transportation:</span>
                <span className="text-white font-bold">{pkg.transportation}</span>
              </div>
              <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800 space-y-1">
                <span className="text-slate-400 block font-semibold">Meals:</span>
                <span className="text-white font-bold">{pkg.meals}</span>
              </div>
            </div>
          </div>

          {/* Cancellation Policy Card */}
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-2">
            <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Cancellation Policy</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              {pkg.cancellationPolicy || 'Full refund up to 7 days before departure date. 50% refund within 3 to 7 days.'}
            </p>
          </div>

        </div>

      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          packageData={pkg}
          onClose={() => setShowBookingModal(false)}
        />
      )}

    </div>
  );
}
