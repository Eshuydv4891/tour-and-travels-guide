import React from 'react';
import { Compass, Shield, Award, Users, Globe, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-400">About Our Platform</span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
          Tour & Travels Guide
        </h1>
        <p className="text-sky-400 font-bold text-base">“Explore More. Travel Better. Create Memories.”</p>
        <p className="text-slate-400 text-sm leading-relaxed">
          Founded as a modern major MERN application project, Tour & Travels Guide redefines how travelers discover Indian tourist places, plan custom itineraries with AI, and book unforgettable holiday packages.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="glass-card p-8 rounded-3xl border border-slate-800 space-y-3">
          <Globe className="w-10 h-10 text-sky-400" />
          <h3 className="text-xl font-bold text-white">30+ Destinations</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Detailed guides spanning Agra, Manali, Goa, Varanasi, Leh, and more with OpenStreetMap integration.
          </p>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-slate-800 space-y-3">
          <Award className="w-10 h-10 text-emerald-400" />
          <h3 className="text-xl font-bold text-white">AI Travel Assistant</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Generate custom day-by-day itineraries and budget estimations powered by generative intelligence.
          </p>
        </div>

        <div className="glass-card p-8 rounded-3xl border border-slate-800 space-y-3">
          <Shield className="w-10 h-10 text-amber-400" />
          <h3 className="text-xl font-bold text-white">Secure MERN Stack</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            JWT authentication, bcrypt security, MongoDB Atlas compatibility, and full Admin control dashboard.
          </p>
        </div>
      </div>

    </div>
  );
}
