import React, { useState } from 'react';
import { X, Calendar, Users, ShieldCheck, CreditCard, CheckCircle2, AlertCircle } from 'lucide-react';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function BookingModal({ packageData, destinationData, onClose, onSuccess }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const basePrice = packageData 
    ? (packageData.discountPrice || packageData.price) 
    : (destinationData?.averageBudget || 10000);

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    numberOfTravelers: 2,
    travelDate: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
    specialRequest: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successBooking, setSuccessBooking] = useState(null);

  const totalAmount = basePrice * formData.numberOfTravelers;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const payload = {
        packageId: packageData?._id || null,
        destinationId: destinationData?._id || null,
        packageName: packageData?.name || `${destinationData?.name} Tour Experience`,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        numberOfTravelers: Number(formData.numberOfTravelers),
        travelDate: formData.travelDate,
        specialRequest: formData.specialRequest,
        totalAmount
      };

      const { data } = await API.post('/bookings', payload);
      setSuccessBooking(data);
      if (onSuccess) onSuccess(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Booking creation failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="glass-panel w-full max-w-lg rounded-3xl border border-slate-700/80 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-sky-400 font-bold uppercase tracking-wider">Book Tour Package</span>
            <h3 className="text-lg font-bold text-white line-clamp-1">
              {packageData?.name || destinationData?.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {successBooking ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-white">Booking Confirmed!</h4>
              <p className="text-sm text-slate-300">
                Thank you, <strong className="text-white">{successBooking.fullName}</strong>. Your booking ID <code className="bg-slate-800 px-2 py-0.5 rounded text-sky-400">{successBooking._id}</code> has been confirmed.
              </p>
              <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Paid (Demo):</span>
                  <span className="text-emerald-400 font-bold text-sm">₹{successBooking.totalAmount.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Travel Date:</span>
                  <span className="text-slate-200">{new Date(successBooking.travelDate).toLocaleDateString()}</span>
                </div>
              </div>
              <button
                onClick={() => {
                  onClose();
                  navigate('/dashboard');
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-bold text-sm shadow-lg"
              >
                Go to My Dashboard
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">No. of Travelers</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    required
                    value={formData.numberOfTravelers}
                    onChange={(e) => setFormData({ ...formData, numberOfTravelers: e.target.value })}
                    className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Travel Date</label>
                  <input
                    type="date"
                    required
                    value={formData.travelDate}
                    onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                    className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Special Request (Optional)</label>
                <textarea
                  rows="2"
                  placeholder="e.g. Vegetarian meals, early check-in, pickup requirement..."
                  value={formData.specialRequest}
                  onChange={(e) => setFormData({ ...formData, specialRequest: e.target.value })}
                  className="w-full bg-slate-950 text-white text-xs px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-sky-500"
                />
              </div>

              {/* Price Calculation Box */}
              <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Base Price per person:</span>
                  <span>₹{basePrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Travelers:</span>
                  <span>× {formData.numberOfTravelers}</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-sm font-bold text-white">Total Amount:</span>
                  <span className="text-xl font-extrabold text-sky-400">
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Demo Payment Notice */}
              <div className="flex items-center gap-2 text-[11px] text-emerald-400 bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-500/20">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Instant Demo Payment enabled. No actual credit card charge required.</span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-white font-bold text-sm shadow-xl shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4" />
                <span>{loading ? 'Processing Booking...' : `Pay ₹${totalAmount.toLocaleString('en-IN')} & Confirm`}</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
