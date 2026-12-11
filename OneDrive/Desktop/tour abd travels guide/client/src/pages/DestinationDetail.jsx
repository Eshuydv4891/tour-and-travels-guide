import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import MapView from '../components/MapView';
import BookingModal from '../components/BookingModal';
import RatingStars from '../components/RatingStars';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import { 
  MapPin, 
  Clock, 
  IndianRupee, 
  Sun, 
  Bus, 
  Utensils, 
  ShoppingBag, 
  ShieldAlert, 
  Lightbulb, 
  Heart, 
  Calendar, 
  Package, 
  Star, 
  Hotel, 
  MessageSquare, 
  Send, 
  CheckCircle2 
} from 'lucide-react';

export default function DestinationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [destination, setDestination] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [showBookingModal, setShowBookingModal] = useState(false);

  // Review Form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const favorite = destination ? isFavorite(destination._id) : false;

  useEffect(() => {
    const fetchDetailData = async () => {
      setLoading(true);
      try {
        const [destRes, hotelsRes, reviewsRes] = await Promise.all([
          API.get(`/destinations/${id}`),
          API.get(`/hotels?destinationId=${id}`),
          API.get(`/reviews/${id}`)
        ]);
        setDestination(destRes.data);
        setHotels(hotelsRes.data || []);
        setReviews(reviewsRes.data || []);
      } catch (error) {
        console.error('Error loading destination detail:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetailData();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    if (!reviewText.trim()) return;

    setSubmittingReview(true);
    try {
      const { data } = await API.post('/reviews', {
        destinationId: destination._id,
        targetName: destination.name,
        rating: reviewRating,
        reviewText
      });
      setReviews([data, ...reviews]);
      setReviewText('');
      setReviewSuccess(true);
      setTimeout(() => setReviewSuccess(false), 4000);
    } catch (err) {
      console.error('Review submit failed:', err);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="text-slate-400 text-sm">Loading destination details...</p>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Destination Not Found</h2>
        <Link to="/destinations" className="px-6 py-2 bg-sky-600 text-white rounded-full text-sm inline-block">
          Back to Destinations
        </Link>
      </div>
    );
  }

  const coverImg = destination.images && destination.images[0] 
    ? destination.images[0] 
    : 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=1200';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* 1. HERO BANNER & ACTION BAR */}
      <div className="relative rounded-3xl overflow-hidden min-h-[60vh] flex items-end p-6 sm:p-10 border border-slate-800 shadow-2xl">
        <img
          src={coverImg}
          alt={destination.name}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

        <div className="relative z-10 w-full flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-sky-500/20 backdrop-blur-md border border-sky-500/40 text-sky-300 text-xs font-bold uppercase">
                {destination.category}
              </span>
              <div className="flex items-center gap-1 bg-amber-500/20 backdrop-blur-md px-3 py-1 rounded-full border border-amber-500/30 text-amber-300 text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-current text-amber-400" />
                <span>{destination.rating} ({reviews.length} reviews)</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
              {destination.name}
            </h1>
            
            <p className="text-slate-300 text-sm sm:text-base flex items-center gap-2 font-medium">
              <MapPin className="w-4 h-4 text-sky-400" />
              <span>{destination.city}, {destination.state}, {destination.country}</span>
            </p>
          </div>

          {/* Key CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => toggleFavorite(destination._id)}
              className={`p-3.5 rounded-2xl backdrop-blur-md border transition-all ${
                favorite
                  ? 'bg-rose-500 text-white border-rose-400 shadow-lg shadow-rose-500/30'
                  : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:text-rose-400'
              }`}
              title={favorite ? 'Remove from Favorites' : 'Add to Favorites'}
            >
              <Heart className={`w-5 h-5 ${favorite ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={() => navigate(`/trip-planner?dest=${encodeURIComponent(destination.name)}`)}
              className="px-5 py-3.5 rounded-2xl bg-slate-900/90 border border-slate-700 hover:border-orange-500/60 text-white text-xs sm:text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-lg"
            >
              <Calendar className="w-4 h-4 text-orange-400" />
              <span>Plan My Trip</span>
            </button>

            <button
              onClick={() => setShowBookingModal(true)}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white text-xs sm:text-sm font-extrabold flex items-center gap-2 shadow-xl shadow-sky-500/25 transition-all hover:scale-105"
            >
              <Package className="w-4 h-4" />
              <span>Book Package</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. HIGHLIGHT QUICK STATS BAR */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 block">Recommended Duration</span>
            <span className="text-sm font-bold text-white">{destination.recommendedDuration}</span>
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0">
            <IndianRupee className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 block">Average Budget</span>
            <span className="text-sm font-bold text-white">₹{destination.averageBudget?.toLocaleString('en-IN')} / person</span>
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Sun className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 block">Best Time to Visit</span>
            <span className="text-sm font-bold text-white">{destination.bestTimeToVisit}</span>
          </div>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
            <Bus className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] text-slate-400 block">Transportation</span>
            <span className="text-xs font-bold text-white line-clamp-1">{destination.transportation}</span>
          </div>
        </div>
      </div>

      {/* 3. MAIN CONTENT GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Description, Attractions, Things To Do */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Overview Section */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
            <h2 className="text-2xl font-bold text-white">About {destination.name}</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {destination.description}
            </p>
          </div>

          {/* Popular Attractions */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-sky-400" />
              <span>Popular Tourist Attractions</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {destination.attractions?.map((attraction, idx) => (
                <div key={idx} className="p-3.5 bg-slate-900/80 rounded-2xl border border-slate-800 flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-sky-500/20 text-sky-400 font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-semibold text-slate-200">{attraction}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Things to Do */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-400" />
              <span>Top Things to Do</span>
            </h3>
            <ul className="space-y-2.5">
              {destination.thingsToDo?.map((thing, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{thing}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Local Food & Shopping */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <Utensils className="w-5 h-5 text-amber-400" />
                <span>Local Food Delicacies</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {destination.localFood?.map((food, idx) => (
                  <li key={idx} className="bg-slate-900 p-2 rounded-xl border border-slate-800">{food}</li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-purple-400" />
                <span>Shopping & Markets</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {destination.shopping?.map((shop, idx) => (
                  <li key={idx} className="bg-slate-900 p-2 rounded-xl border border-slate-800">{shop}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Travel & Safety Tips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
              <h4 className="text-base font-bold text-emerald-400 flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                <span>Travel Tips</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {destination.travelTips?.map((tip, idx) => (
                  <li key={idx}>• {tip}</li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
              <h4 className="text-base font-bold text-amber-400 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5" />
                <span>Safety Tips</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-300">
                {destination.safetyTips?.map((safe, idx) => (
                  <li key={idx}>• {safe}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Leaflet OpenStreetMap */}
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-sky-400" />
              <span>Interactive Map & Coordinates</span>
            </h3>
            <MapView
              latitude={destination.latitude || 27.1751}
              longitude={destination.longitude || 78.0421}
              title={destination.name}
              attractions={destination.attractions}
            />
          </div>

          {/* Customer Reviews Section */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-sky-400" />
                <span>Reviews & Ratings ({reviews.length})</span>
              </h3>
            </div>

            {/* Write Review Form */}
            {user ? (
              <form onSubmit={handleReviewSubmit} className="p-4 bg-slate-900/90 rounded-2xl border border-slate-800 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Leave a Review</h4>
                {reviewSuccess && (
                  <div className="p-2 bg-emerald-500/20 text-emerald-300 text-xs rounded-lg">
                    Thank you! Your review has been published.
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Rating:</span>
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                    className="bg-slate-950 text-white text-xs p-1.5 rounded-lg border border-slate-800"
                  >
                    <option value={5}>5 Stars ★★★★★</option>
                    <option value={4}>4 Stars ★★★★</option>
                    <option value={3}>3 Stars ★★★</option>
                    <option value={2}>2 Stars ★★</option>
                    <option value={1}>1 Star ★</option>
                  </select>
                </div>
                <textarea
                  rows="2"
                  placeholder="Share your travel experience, food recommendations or guide tips..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  className="w-full bg-slate-950 text-white text-xs p-3 rounded-xl border border-slate-800 focus:outline-none focus:border-sky-500"
                />
                <button
                  type="submit"
                  disabled={submittingReview || !reviewText.trim()}
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Review</span>
                </button>
              </form>
            ) : (
              <div className="p-4 bg-slate-900/50 rounded-2xl text-center text-xs text-slate-400">
                Please <Link to="/login" className="text-sky-400 underline font-bold">Login</Link> to post a review.
              </div>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
              {reviews.map((rev) => (
                <div key={rev._id} className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800/80 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-sky-600 text-white text-xs font-bold flex items-center justify-center">
                        {rev.userName ? rev.userName[0] : 'U'}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">{rev.userName}</span>
                        <span className="text-[10px] text-slate-500">{new Date(rev.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <RatingStars rating={rev.rating} />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed pl-10">
                    "{rev.reviewText}"
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Sidebar: Nearby Hotels & Quick Booking Widget */}
        <div className="space-y-6">
          
          {/* Quick Booking Summary Card */}
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4 sticky top-28">
            <h3 className="text-lg font-bold text-white">Plan Your Visit</h3>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Est. Budget:</span>
                <span className="font-bold text-white">₹{destination.averageBudget?.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Duration:</span>
                <span className="font-bold text-white">{destination.recommendedDuration}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Category:</span>
                <span className="font-bold text-sky-400">{destination.category}</span>
              </div>
            </div>

            <button
              onClick={() => setShowBookingModal(true)}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-xs shadow-lg shadow-sky-500/25 transition-all hover:scale-105"
            >
              Book Destination Tour
            </button>
          </div>

          {/* Nearby Hotels Card */}
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Hotel className="w-5 h-5 text-amber-400" />
              <span>Recommended Hotels</span>
            </h3>

            {hotels.length === 0 ? (
              <p className="text-xs text-slate-500">No specific hotels listed yet.</p>
            ) : (
              <div className="space-y-3">
                {hotels.map((hotel) => (
                  <div key={hotel._id} className="p-3 bg-slate-900 rounded-2xl border border-slate-800 flex gap-3">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 text-xs space-y-1">
                      <h4 className="font-bold text-white line-clamp-1">{hotel.name}</h4>
                      <p className="text-[10px] text-slate-400">{hotel.address}</p>
                      <div className="flex items-center justify-between font-bold text-sky-400 pt-1">
                        <span>₹{hotel.pricePerNight?.toLocaleString('en-IN')}/night</span>
                        <span className="text-amber-400 text-[10px]">★ {hotel.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          destinationData={destination}
          onClose={() => setShowBookingModal(false)}
        />
      )}

    </div>
  );
}
