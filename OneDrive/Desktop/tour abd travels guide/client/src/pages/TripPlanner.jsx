import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Calendar, Plus, Trash2, Save, MapPin, IndianRupee, CheckCircle2, Clock } from 'lucide-react';

export default function TripPlanner() {
  const [searchParams] = useSearchParams();
  const initialDest = searchParams.get('dest') || 'Manali';
  const { user } = useAuth();
  const navigate = useNavigate();

  const [title, setTitle] = useState(`${initialDest} Customized Trip`);
  const [destination, setDestination] = useState(initialDest);
  const [durationDays, setDurationDays] = useState(3);
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);

  const [days, setDays] = useState([
    { day: 1, title: 'Day 1: Arrival & Local Exploration', activities: ['Hotel Check-in', 'Explore local market & food'], estimatedCost: 3000 },
    { day: 2, title: 'Day 2: Major Sightseeing Tour', activities: ['Morning monument photography', 'Sunset viewpoint'], estimatedCost: 4000 },
    { day: 3, title: 'Day 3: Shopping & Departure', activities: ['Souvenir shopping', 'Departure transfer'], estimatedCost: 2500 }
  ]);

  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleDurationChange = (newDuration) => {
    const num = Math.max(1, parseInt(newDuration) || 1);
    setDurationDays(num);
    
    if (num > days.length) {
      const added = [];
      for (let i = days.length + 1; i <= num; i++) {
        added.push({
          day: i,
          title: `Day ${i}: Sightseeing & Activities`,
          activities: ['Explore local sights', 'Dinner at popular cafe'],
          estimatedCost: 3000
        });
      }
      setDays([...days, ...added]);
    } else {
      setDays(days.slice(0, num));
    }
  };

  const handleAddActivity = (dayIndex) => {
    const newDays = [...days];
    newDays[dayIndex].activities.push('New Activity');
    setDays(newDays);
  };

  const handleActivityChange = (dayIndex, actIndex, value) => {
    const newDays = [...days];
    newDays[dayIndex].activities[actIndex] = value;
    setDays(newDays);
  };

  const handleRemoveActivity = (dayIndex, actIndex) => {
    const newDays = [...days];
    newDays[dayIndex].activities.splice(actIndex, 1);
    setDays(newDays);
  };

  const handleCostChange = (dayIndex, value) => {
    const newDays = [...days];
    newDays[dayIndex].estimatedCost = Number(value) || 0;
    setDays(newDays);
  };

  const totalBudget = days.reduce((acc, d) => acc + (d.estimatedCost || 0), 0);

  const handleSaveItinerary = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setSaving(true);
    try {
      await API.post('/itineraries', {
        title,
        destination,
        durationDays,
        startDate,
        totalEstimatedBudget: totalBudget,
        days
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (error) {
      console.error('Error saving itinerary:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-orange-400">Custom Trip Designer</span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
          My Trip Planner
        </h1>
        <p className="text-sm sm:text-base text-slate-400">
          Build your custom day-by-day travel plan, add activities, calculate estimated budget, and save to your profile!
        </p>
      </div>

      {/* Main Settings Card */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
        
        {savedSuccess && (
          <div className="p-4 bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm font-bold rounded-2xl flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            <span>Itinerary saved successfully! View it in your User Dashboard.</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Trip Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Destination</label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Duration (Days)</label>
            <input
              type="number"
              min="1"
              max="14"
              value={durationDays}
              onChange={(e) => handleDurationChange(e.target.value)}
              className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-slate-950 text-white text-sm px-4 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>

        {/* Budget Counter Banner */}
        <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold">
              <IndianRupee className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs text-slate-400 block">Calculated Total Budget</span>
              <span className="text-xl font-extrabold text-white">₹{totalBudget.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <button
            onClick={handleSaveItinerary}
            disabled={saving}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-extrabold text-sm shadow-lg shadow-orange-500/20 transition-all hover:scale-105 flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Itinerary to Profile'}</span>
          </button>
        </div>

      </div>

      {/* Days Breakdown Builder */}
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Calendar className="w-5 h-5 text-orange-400" />
          <span>Day-by-Day Activity Schedule</span>
        </h2>

        <div className="space-y-6">
          {days.map((dayItem, dIdx) => (
            <div key={dIdx} className="glass-card p-6 rounded-3xl border border-slate-800 space-y-4">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 font-bold text-xs flex items-center justify-center border border-orange-500/30 shrink-0">
                    Day {dayItem.day}
                  </span>
                  <input
                    type="text"
                    value={dayItem.title}
                    onChange={(e) => {
                      const newDays = [...days];
                      newDays[dIdx].title = e.target.value;
                      setDays(newDays);
                    }}
                    className="bg-transparent text-lg font-bold text-white focus:outline-none border-b border-slate-700 w-full"
                  />
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-slate-400">Est. Day Cost: ₹</span>
                  <input
                    type="number"
                    value={dayItem.estimatedCost}
                    onChange={(e) => handleCostChange(dIdx, e.target.value)}
                    className="w-24 bg-slate-950 text-white text-xs px-2 py-1 rounded-lg border border-slate-800"
                  />
                </div>
              </div>

              {/* Activities List */}
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-slate-400">Activities:</label>
                {dayItem.activities.map((act, aIdx) => (
                  <div key={aIdx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={act}
                      onChange={(e) => handleActivityChange(dIdx, aIdx, e.target.value)}
                      className="flex-1 bg-slate-950 text-white text-xs px-3 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-orange-500"
                    />
                    <button
                      onClick={() => handleRemoveActivity(dIdx, aIdx)}
                      className="p-2 text-slate-500 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                <button
                  onClick={() => handleAddActivity(dIdx)}
                  className="mt-2 text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Activity
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
