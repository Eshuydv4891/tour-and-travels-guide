import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Heart, Clock, IndianRupee, ArrowRight } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

export default function DestinationCard({ destination }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(destination._id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(destination._id);
  };

  const coverImage = destination.images && destination.images.length > 0 
    ? destination.images[0] 
    : 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800';

  return (
    <div className="group glass-card rounded-2xl overflow-hidden border border-slate-800 hover:border-sky-500/50 transition-all duration-300 flex flex-col hover:shadow-xl hover:shadow-sky-500/10 hover:-translate-y-1">
      
      {/* Card Image Container */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={coverImage}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        
        {/* Category Pill */}
        <span className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-sky-300 text-xs font-semibold px-3 py-1 rounded-full border border-sky-500/30">
          {destination.category}
        </span>

        {/* Favorite Bookmark Button */}
        <button
          onClick={handleFavoriteClick}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
            favorite 
              ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/40' 
              : 'bg-slate-900/70 text-slate-300 hover:text-rose-400 hover:bg-slate-900'
          }`}
          title={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
        </button>

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-amber-500/20 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-amber-500/30 text-amber-300 text-xs font-bold">
          <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
          <span>{destination.rating || '4.8'}</span>
        </div>

        {/* State / City */}
        <div className="absolute bottom-3 right-3 flex items-center gap-1 text-slate-300 text-xs font-medium">
          <MapPin className="w-3.5 h-3.5 text-sky-400" />
          <span>{destination.state}</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors line-clamp-1">
            {destination.name}
          </h3>
          <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
            {destination.shortDescription || destination.description}
          </p>
        </div>

        {/* Details Footer */}
        <div className="pt-3 border-t border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>{destination.recommendedDuration}</span>
            </div>
            <div className="flex items-center gap-1 font-bold text-sky-300">
              <span>Avg ₹{destination.averageBudget?.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <Link
            to={`/destination/${destination._id}`}
            className="w-full py-2.5 rounded-xl bg-slate-800/90 hover:bg-sky-600 text-slate-200 hover:text-white text-xs font-semibold flex items-center justify-center gap-2 transition-all group-hover:shadow-md"
          >
            <span>Explore Destination</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

    </div>
  );
}
