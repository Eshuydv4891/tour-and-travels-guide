import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { 
  Shield, 
  Users, 
  MapPin, 
  Package, 
  IndianRupee, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Plus, 
  Trash2, 
  Edit3, 
  Search, 
  MessageSquare, 
  Ban, 
  Lock 
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('stats');

  const [stats, setStats] = useState(null);
  const [destinations, setDestinations] = useState([]);
  const [packages, setPackages] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // New Destination Modal state
  const [showAddDestModal, setShowAddDestModal] = useState(false);
  const [newDest, setNewDest] = useState({
    name: '',
    state: '',
    city: '',
    category: 'Historical',
    description: '',
    shortDescription: '',
    bestTimeToVisit: 'October to March',
    recommendedDuration: '3 Days / 2 Nights',
    averageBudget: 10000,
    latitude: 27.1751,
    longitude: 78.0421
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, destRes, pkgRes, bookRes, userRes, revRes] = await Promise.all([
        API.get('/admin/stats'),
        API.get('/destinations?limit=100'),
        API.get('/packages'),
        API.get('/bookings'),
        API.get('/admin/users'),
        API.get('/reviews/all')
      ]);
      setStats(statsRes.data);
      setDestinations(destRes.data.destinations || []);
      setPackages(pkgRes.data || []);
      setBookings(bookRes.data || []);
      setUsers(userRes.data || []);
      setReviews(revRes.data || []);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) fetchData();
  }, [isAdmin]);

  const handleCreateDestination = async (e) => {
    e.preventDefault();
    try {
      await API.post('/destinations', newDest);
      setShowAddDestModal(false);
      fetchData();
    } catch (err) {
      console.error('Error creating destination:', err);
    }
  };

  const handleDeleteDestination = async (id) => {
    if (window.confirm('Are you sure you want to delete this destination?')) {
      try {
        await API.delete(`/destinations/${id}`);
        fetchData();
      } catch (err) {
        console.error('Error deleting destination:', err);
      }
    }
  };

  const handleUpdateBookingStatus = async (id, status) => {
    try {
      await API.put(`/bookings/${id}`, { bookingStatus: status });
      fetchData();
    } catch (err) {
      console.error('Error updating booking status:', err);
    }
  };

  const handleToggleBlockUser = async (id) => {
    try {
      await API.put(`/admin/users/${id}/block`);
      fetchData();
    } catch (err) {
      console.error('Error blocking user:', err);
    }
  };

  const handleDeleteReview = async (id) => {
    try {
      await API.delete(`/reviews/${id}`);
      fetchData();
    } catch (err) {
      console.error('Error deleting review:', err);
    }
  };

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 glass-panel rounded-3xl text-center space-y-4">
        <Lock className="w-12 h-12 text-rose-500 mx-auto" />
        <h2 className="text-2xl font-bold text-white">Access Denied</h2>
        <p className="text-sm text-slate-400">Administrator privileges required to view this dashboard.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Admin Control Center</h1>
            <p className="text-xs text-amber-400 font-semibold">Logged in as {user.name} ({user.email})</p>
          </div>
        </div>

        <button
          onClick={fetchData}
          className="px-4 py-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white text-xs font-bold border border-slate-800"
        >
          Refresh Data
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('stats')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'stats'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          Overview KPIs
        </button>

        <button
          onClick={() => setActiveTab('destinations')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'destinations'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          Destinations ({destinations.length})
        </button>

        <button
          onClick={() => setActiveTab('packages')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'packages'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          Packages ({packages.length})
        </button>

        <button
          onClick={() => setActiveTab('bookings')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'bookings'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          Bookings ({bookings.length})
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'users'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          Users ({users.length})
        </button>

        <button
          onClick={() => setActiveTab('reviews')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
            activeTab === 'reviews'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          Reviews ({reviews.length})
        </button>
      </div>

      {/* 1. OVERVIEW KPIS */}
      {activeTab === 'stats' && stats && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            
            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[11px] text-slate-400">Total Users</span>
              <span className="text-2xl font-extrabold text-white block">{stats.totalUsers}</span>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[11px] text-slate-400">Destinations</span>
              <span className="text-2xl font-extrabold text-sky-400 block">{stats.totalDestinations}</span>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[11px] text-slate-400">Packages</span>
              <span className="text-2xl font-extrabold text-amber-400 block">{stats.totalPackages}</span>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[11px] text-slate-400">Total Bookings</span>
              <span className="text-2xl font-extrabold text-white block">{stats.totalBookings}</span>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[11px] text-slate-400">Pending Bookings</span>
              <span className="text-2xl font-extrabold text-orange-400 block">{stats.pendingBookings}</span>
            </div>

            <div className="glass-card p-4 rounded-2xl border border-slate-800 space-y-1">
              <span className="text-[11px] text-slate-400">Total Revenue</span>
              <span className="text-xl font-extrabold text-emerald-400 block">₹{stats.totalRevenue?.toLocaleString('en-IN')}</span>
            </div>

          </div>

          {/* Recent Bookings Table */}
          <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white">Recent Customer Bookings</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Package / Destination</th>
                    <th className="p-3">Travel Date</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {stats.recentBookings?.map((b) => (
                    <tr key={b._id} className="hover:bg-slate-900/50">
                      <td className="p-3 font-semibold text-white">{b.fullName}</td>
                      <td className="p-3">{b.packageName}</td>
                      <td className="p-3">{new Date(b.travelDate).toLocaleDateString()}</td>
                      <td className="p-3 font-bold text-sky-400">₹{b.totalAmount?.toLocaleString('en-IN')}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          b.bookingStatus === 'confirmed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                        }`}>
                          {b.bookingStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* 2. DESTINATIONS MANAGEMENT */}
      {activeTab === 'destinations' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white">Manage Destinations</h3>
            <button
              onClick={() => setShowAddDestModal(true)}
              className="px-4 py-2 rounded-xl bg-amber-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Destination</span>
            </button>
          </div>

          <div className="glass-card rounded-3xl overflow-hidden border border-slate-800">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-900 text-slate-400 uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Name</th>
                    <th className="p-3">State</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Avg Budget</th>
                    <th className="p-3">Rating</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {destinations.map((d) => (
                    <tr key={d._id} className="hover:bg-slate-900/40">
                      <td className="p-3 font-bold text-white">{d.name}</td>
                      <td className="p-3">{d.state}</td>
                      <td className="p-3 text-sky-400 font-semibold">{d.category}</td>
                      <td className="p-3">₹{d.averageBudget?.toLocaleString('en-IN')}</td>
                      <td className="p-3 font-bold text-amber-400">★ {d.rating}</td>
                      <td className="p-3 text-right">
                        <button
                          onClick={() => handleDeleteDestination(d._id)}
                          className="p-1.5 text-rose-400 hover:bg-rose-950/40 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. BOOKINGS MANAGEMENT */}
      {activeTab === 'bookings' && (
        <div className="glass-card rounded-3xl overflow-hidden border border-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3">Booking ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Package / Dest</th>
                  <th className="p-3">Travel Date</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-slate-900/40">
                    <td className="p-3 font-mono text-[10px] text-slate-400">{b._id}</td>
                    <td className="p-3 font-bold text-white">{b.fullName}<br/><span className="text-[10px] text-slate-500">{b.email}</span></td>
                    <td className="p-3">{b.packageName}</td>
                    <td className="p-3">{new Date(b.travelDate).toLocaleDateString()}</td>
                    <td className="p-3 font-bold text-sky-400">₹{b.totalAmount?.toLocaleString('en-IN')}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        b.bookingStatus === 'confirmed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                      }`}>
                        {b.bookingStatus}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-1">
                      {b.bookingStatus !== 'confirmed' && (
                        <button
                          onClick={() => handleUpdateBookingStatus(b._id, 'confirmed')}
                          className="px-2 py-1 bg-emerald-600 text-white rounded text-[10px] font-bold"
                        >
                          Confirm
                        </button>
                      )}
                      {b.bookingStatus !== 'cancelled' && (
                        <button
                          onClick={() => handleUpdateBookingStatus(b._id, 'cancelled')}
                          className="px-2 py-1 bg-rose-600 text-white rounded text-[10px] font-bold"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4. USERS MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="glass-card rounded-3xl overflow-hidden border border-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900 text-slate-400 uppercase text-[10px]">
                <tr>
                  <th className="p-3">Name</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Block Control</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-slate-900/40">
                    <td className="p-3 font-bold text-white">{u.name}</td>
                    <td className="p-3">{u.email}</td>
                    <td className="p-3 font-bold uppercase text-[10px] text-amber-400">{u.role}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        u.isBlocked ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'
                      }`}>
                        {u.isBlocked ? 'BLOCKED' : 'ACTIVE'}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {u.role !== 'admin' && (
                        <button
                          onClick={() => handleToggleBlockUser(u._id)}
                          className={`px-3 py-1 rounded text-[10px] font-bold ${
                            u.isBlocked ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                          }`}
                        >
                          {u.isBlocked ? 'Unblock' : 'Block'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ADD DESTINATION MODAL */}
      {showAddDestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-panel w-full max-w-lg p-6 rounded-3xl border border-slate-800 space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white">Add New Destination</h3>
            <form onSubmit={handleCreateDestination} className="space-y-3">
              <input
                placeholder="Destination Name (e.g. Manali)"
                required
                value={newDest.name}
                onChange={(e) => setNewDest({ ...newDest, name: e.target.value })}
                className="w-full bg-slate-950 text-white text-xs p-3 rounded-xl border border-slate-800"
              />
              <input
                placeholder="State (e.g. Himachal Pradesh)"
                required
                value={newDest.state}
                onChange={(e) => setNewDest({ ...newDest, state: e.target.value })}
                className="w-full bg-slate-950 text-white text-xs p-3 rounded-xl border border-slate-800"
              />
              <input
                placeholder="City"
                required
                value={newDest.city}
                onChange={(e) => setNewDest({ ...newDest, city: e.target.value })}
                className="w-full bg-slate-950 text-white text-xs p-3 rounded-xl border border-slate-800"
              />
              <select
                value={newDest.category}
                onChange={(e) => setNewDest({ ...newDest, category: e.target.value })}
                className="w-full bg-slate-950 text-white text-xs p-3 rounded-xl border border-slate-800"
              >
                <option value="Historical">Historical</option>
                <option value="Hill Stations">Hill Stations</option>
                <option value="Beaches">Beaches</option>
                <option value="Religious">Religious</option>
                <option value="Wildlife">Wildlife</option>
                <option value="Adventure">Adventure</option>
              </select>
              <textarea
                placeholder="Description"
                required
                rows="3"
                value={newDest.description}
                onChange={(e) => setNewDest({ ...newDest, description: e.target.value, shortDescription: e.target.value.substring(0, 100) })}
                className="w-full bg-slate-950 text-white text-xs p-3 rounded-xl border border-slate-800"
              />
              <input
                type="number"
                placeholder="Average Budget"
                value={newDest.averageBudget}
                onChange={(e) => setNewDest({ ...newDest, averageBudget: Number(e.target.value) })}
                className="w-full bg-slate-950 text-white text-xs p-3 rounded-xl border border-slate-800"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddDestModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 text-xs font-bold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 text-white text-xs font-bold rounded-xl"
                >
                  Create Destination
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
