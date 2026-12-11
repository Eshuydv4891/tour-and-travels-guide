import React, { useState, useEffect } from 'react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import DestinationCard from '../components/DestinationCard';
import { User, Package, Heart, Calendar, MessageSquare, Shield, LogOut, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export default function UserDashboard() {
  const { user, logout, updateProfile, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('bookings');

  const [bookings, setBookings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [itineraries, setItineraries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Profile Edit State
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [updatingProfile, setUpdatingProfile] = useState(false);
  const [profileMsg, setProfileMsg] = useState('');

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        const [bookRes, favRes, itinRes] = await Promise.all([
          API.get('/bookings/my'),
          API.get('/favorites'),
          API.get('/itineraries')
        ]);
        setBookings(bookRes.data || []);
        setFavorites(favRes.data || []);
        setItineraries(itinRes.data || []);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    if (user) fetchUserData();
  }, [user]);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setUpdatingProfile(true);
    const res = await updateProfile({ phone, avatar });
    setUpdatingProfile(false);
    if (res.success) {
      setProfileMsg('Profile updated successfully!');
      setTimeout(() => setProfileMsg(''), 3000);
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 glass-panel rounded-3xl text-center space-y-4">
        <h2 className="text-2xl font-bold text-white">Login Required</h2>
        <p className="text-sm text-slate-400">Please sign in to access your user dashboard.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* User Banner Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
            alt={user.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-sky-400"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{user.name}</h1>
              {isAdmin && (
                <span className="bg-amber-500/20 text-amber-400 text-xs font-bold px-2.5 py-0.5 rounded-full border border-amber-500/30">
                  ADMIN
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-400">{user.email} • {user.phone || 'No phone set'}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={logout}
            className="px-5 py-2.5 rounded-xl bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-500/30 text-xs font-bold flex items-center gap-2 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('bookings')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'bookings'
              ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>My Bookings ({bookings.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('favorites')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'favorites'
              ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Saved Favorites ({favorites.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('itineraries')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'itineraries'
              ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Saved Itineraries ({itineraries.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('profile')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'profile'
              ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Account Settings</span>
        </button>
      </div>

      {/* Tab 1: Bookings */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {bookings.length === 0 ? (
            <div className="glass-panel p-12 text-center rounded-3xl text-slate-400 text-sm space-y-2">
              <Package className="w-10 h-10 mx-auto text-slate-600" />
              <p className="font-bold text-white text-base">No Bookings Found</p>
              <p>Explore our travel packages and book your next holiday!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking._id} className="glass-card p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-0.5 rounded-full border ${
                        booking.bookingStatus === 'confirmed'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : booking.bookingStatus === 'cancelled'
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/30'
                          : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                      }`}>
                        {booking.bookingStatus}
                      </span>
                      <span className="text-xs text-slate-500">ID: {booking._id}</span>
                    </div>

                    <h3 className="text-lg font-bold text-white">{booking.packageName}</h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
                      <span>Travel Date: <strong className="text-slate-200">{new Date(booking.travelDate).toLocaleDateString()}</strong></span>
                      <span>Travelers: <strong className="text-slate-200">{booking.numberOfTravelers}</strong></span>
                      <span>Booked On: <strong className="text-slate-200">{new Date(booking.createdAt).toLocaleDateString()}</strong></span>
                    </div>
                  </div>

                  <div className="text-right space-y-1 shrink-0 border-t md:border-t-0 border-slate-800 pt-3 md:pt-0">
                    <span className="text-xs text-slate-400 block">Total Paid</span>
                    <span className="text-2xl font-extrabold text-sky-400">₹{booking.totalAmount?.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Saved Favorites */}
      {activeTab === 'favorites' && (
        <div>
          {favorites.length === 0 ? (
            <div className="glass-panel p-12 text-center rounded-3xl text-slate-400 text-sm space-y-2">
              <Heart className="w-10 h-10 mx-auto text-slate-600" />
              <p className="font-bold text-white text-base">No Favorite Destinations</p>
              <p>Click the heart icon on any destination card to bookmark it here!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((fav) => (
                fav.destination && <DestinationCard key={fav._id} destination={fav.destination} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Saved Itineraries */}
      {activeTab === 'itineraries' && (
        <div className="space-y-4">
          {itineraries.length === 0 ? (
            <div className="glass-panel p-12 text-center rounded-3xl text-slate-400 text-sm space-y-2">
              <Calendar className="w-10 h-10 mx-auto text-slate-600" />
              <p className="font-bold text-white text-base">No Custom Itineraries Saved</p>
              <p>Use our Trip Planner tool to design and save your custom day-by-day plans!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {itineraries.map((itin) => (
                <div key={itin._id} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
                  <h3 className="text-lg font-bold text-white">{itin.title}</h3>
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Destination: <strong className="text-sky-400">{itin.destination}</strong></span>
                    <span>Duration: <strong className="text-slate-200">{itin.durationDays} Days</strong></span>
                  </div>
                  <div className="p-3 bg-slate-900 rounded-xl text-xs font-bold text-emerald-400 flex justify-between">
                    <span>Total Est. Budget:</span>
                    <span>₹{itin.totalEstimatedBudget?.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Profile Settings */}
      {activeTab === 'profile' && (
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 max-w-2xl mx-auto space-y-6">
          <h3 className="text-xl font-bold text-white">Update Profile Info</h3>
          {profileMsg && (
            <div className="p-3 bg-emerald-500/20 text-emerald-300 text-xs rounded-xl font-bold">
              {profileMsg}
            </div>
          )}
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Full Name</label>
              <input
                type="text"
                disabled
                value={user.name}
                className="w-full bg-slate-950/60 text-slate-400 text-sm px-4 py-2.5 rounded-xl border border-slate-800 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                disabled
                value={user.email}
                className="w-full bg-slate-950/60 text-slate-400 text-sm px-4 py-2.5 rounded-xl border border-slate-800 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-sky-500"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Avatar Image URL</label>
              <input
                type="text"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-sky-500"
              />
            </div>
            <button
              type="submit"
              disabled={updatingProfile}
              className="w-full py-3 rounded-xl bg-sky-600 text-white text-xs font-bold shadow-lg"
            >
              {updatingProfile ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
