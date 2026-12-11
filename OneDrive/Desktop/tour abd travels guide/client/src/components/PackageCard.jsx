import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Star, CheckCircle, ArrowRight, Tag, Bus, Hotel, Utensils } from 'lucide-react';

export default function PackageCard({ pkg, onBookClick }) {
  const image = pkg.images && pkg.images.length > 0 
    ? pkg.images[0] 
    : 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&q=80&w=800';

  const hasDiscount = pkg.discountPrice && pkg.discountPrice < pkg.price;

  return (
    <div className="group glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-500/40 transition-all duration-300 flex flex-col hover:shadow-xl hover:shadow-amber-500/10 hover:-translate-y-1">
      
      {/* Package Header Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={pkg.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        
        {/* Discount Badge */}
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg shadow-amber-500/30 flex items-center gap-1">
            <Tag className="w-3 h-3" />
            <span>SAVE ₹{(pkg.price - pkg.discountPrice).toLocaleString('en-IN')}</span>
          </span>
        )}

        {/* Duration Badge */}
        <span className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1">
          <Clock className="w-3 h-3" />
          <span>{pkg.duration}</span>
        </span>

        {/* Rating */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-slate-900/80 backdrop-blur-md px-2 py-0.5 rounded-full border border-amber-500/30 text-amber-300 text-xs font-bold">
          <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
          <span>{pkg.rating || '4.9'}</span>
        </div>
      </div>

      {/* Package Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <span className="text-xs text-sky-400 font-medium tracking-wide uppercase">
            {pkg.destinationName || 'Tour Package'}
          </span>
          <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-1 mt-0.5">
            {pkg.name}
          </h3>

          {/* Quick Inclusions */}
          <div className="grid grid-cols-3 gap-2 mt-3 text-[11px] text-slate-300">
            <div className="flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-lg border border-slate-800 truncate">
              <Hotel className="w-3 h-3 text-sky-400 shrink-0" />
              <span className="truncate">{pkg.hotel ? 'Hotel' : 'Stay'}</span>
            </div>
            <div className="flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-lg border border-slate-800 truncate">
              <Bus className="w-3 h-3 text-emerald-400 shrink-0" />
              <span className="truncate">Cab/Bus</span>
            </div>
            <div className="flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-lg border border-slate-800 truncate">
              <Utensils className="w-3 h-3 text-amber-400 shrink-0" />
              <span className="truncate">Meals</span>
            </div>
          </div>
        </div>

        {/* Pricing & Actions */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] text-slate-400 block">Starting from</span>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-white">
                ₹{(pkg.discountPrice || pkg.price).toLocaleString('en-IN')}
              </span>
              {hasDiscount && (
                <span className="text-xs text-slate-500 line-through">
                  ₹{pkg.price.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/package/${pkg._id}`}
              className="p-2.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
              title="View Package Itinerary"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => onBookClick && onBookClick(pkg)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-xs font-bold shadow-md shadow-amber-500/20 transition-all hover:scale-105 active:scale-95"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
