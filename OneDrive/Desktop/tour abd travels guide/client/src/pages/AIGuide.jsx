import React, { useState } from 'react';
import API from '../services/api';
import { Sparkles, Compass, MapPin, Calendar, IndianRupee, Users, Hotel, CheckCircle, Lightbulb, RefreshCw, Printer } from 'lucide-react';

export default function AIGuide() {
  const [destination, setDestination] = useState('Himachal Pradesh');
  const [duration, setDuration] = useState(5);
  const [budget, setBudget] = useState(20000);
  const [interests, setInterests] = useState('Nature & Snow Adventure');
  const [travelers, setTravelers] = useState(2);

  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await API.post('/ai/travel-plan', {
        destination,
        duration,
        budget,
        interests,
        travelers
      });
      setPlan(data);
    } catch (error) {
      console.error('AI Travel Plan Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Page Title Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span>AI-Powered Itinerary Engine</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
          AI Travel Assistant
        </h1>
        <p className="text-sm sm:text-base text-slate-400">
          Tell us your dream destination, budget & duration, and let our AI curate a personalized day-by-day travel plan instantly.
        </p>
      </div>

      {/* Input Generator Form Box */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-emerald-500/30 shadow-2xl max-w-4xl mx-auto">
        <form onSubmit={handleGenerate} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            
            {/* Destination Input */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                Target Destination
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Himachal Pradesh, Goa, Agra..."
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full bg-slate-950 text-white text-sm px-4 py-3 rounded-2xl border border-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Duration */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-sky-400" />
                Duration (Days)
              </label>
              <input
                type="number"
                min="1"
                max="15"
                required
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full bg-slate-950 text-white text-sm px-4 py-3 rounded-2xl border border-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Total Budget */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <IndianRupee className="w-4 h-4 text-amber-400" />
                Total Budget (₹)
              </label>
              <input
                type="number"
                min="3000"
                step="1000"
                required
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-slate-950 text-white text-sm px-4 py-3 rounded-2xl border border-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Travel Style / Interests */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                Travel Style / Interests
              </label>
              <select
                value={interests}
                onChange={(e) => setInterests(e.target.value)}
                className="w-full bg-slate-950 text-white text-sm px-4 py-3 rounded-2xl border border-slate-800 focus:outline-none focus:border-emerald-500"
              >
                <option value="Nature & Snow Adventure">Nature & Snow Adventure</option>
                <option value="Historical Forts & Heritage">Historical Forts & Heritage</option>
                <option value="Beach & Nightlife Party">Beach & Nightlife Party</option>
                <option value="Spiritual & Temples Retreat">Spiritual & Temples Retreat</option>
                <option value="Food & Cultural Exploration">Food & Cultural Exploration</option>
              </select>
            </div>

            {/* Travelers */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-purple-400" />
                No. of Travelers
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={travelers}
                onChange={(e) => setTravelers(e.target.value)}
                className="w-full bg-slate-950 text-white text-sm px-4 py-3 rounded-2xl border border-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Quick Action Button */}
            <div className="flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/20 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                <span>{loading ? 'AI Generating...' : 'Generate Itinerary'}</span>
              </button>
            </div>

          </div>
        </form>
      </div>

      {/* Generated AI Output Display */}
      {plan && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-500">
          
          {/* Plan Header Summary Card */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-emerald-500/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-gradient-to-r from-slate-900 via-emerald-950/20 to-slate-900">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">AI Recommendation Result</span>
              <h2 className="text-3xl font-extrabold text-white">
                {plan.destination} Tour Plan
              </h2>
              <div className="flex flex-wrap gap-4 text-xs text-slate-300 font-semibold">
                <span className="bg-slate-900 px-3 py-1 rounded-full border border-slate-800">Duration: {plan.duration}</span>
                <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/30">Budget: {plan.estimatedBudget}</span>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="px-5 py-2.5 rounded-xl bg-slate-800 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold flex items-center gap-2 shrink-0"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>

          {/* Grid Layout: Itinerary & Recommendations */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Day-by-Day Itinerary Feed */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-400" />
                <span>Custom Day-by-Day Schedule</span>
              </h3>

              {plan.itinerary?.map((dayObj, idx) => (
                <div key={idx} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-500/30">
                      Day {dayObj.day}
                    </span>
                    {dayObj.estimatedCost > 0 && (
                      <span className="text-xs font-semibold text-slate-400">
                        Est. Cost: ₹{dayObj.estimatedCost.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-bold text-white">{dayObj.title}</h4>

                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300 pt-1">
                    {dayObj.activities?.map((act, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right Sidebar: Recommended Places, Hotels & Tips */}
            <div className="space-y-6">
              
              {/* Hotels */}
              <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
                <h4 className="text-sm font-bold text-amber-400 flex items-center gap-2">
                  <Hotel className="w-4 h-4" />
                  <span>Suggested Stays</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {plan.hotels?.map((h, i) => (
                    <li key={i} className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">{h}</li>
                  ))}
                </ul>
              </div>

              {/* Travel Tips */}
              <div className="glass-card p-6 rounded-3xl border border-slate-800 space-y-3">
                <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  <span>Expert Travel Tips</span>
                </h4>
                <ul className="space-y-2 text-xs text-slate-300">
                  {plan.travelTips?.map((tip, i) => (
                    <li key={i}>• {tip}</li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}
