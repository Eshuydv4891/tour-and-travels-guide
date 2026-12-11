import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Heart, Shield, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 mt-auto pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-sky-500/20">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Tour & Travels Guide</span>
            </Link>
            <p className="text-sky-400 font-medium text-sm">
              “Explore More. Travel Better. Create Memories.”
            </p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Your ultimate dynamic MERN-powered travel companion. Discover 30+ handpicked Indian destinations, book custom packages, generate AI itineraries, and create lifelong memories.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
                <Globe className="w-4 h-4 text-sky-400" />
                <span>30+ Destinations</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span>Verified Booking</span>
              </div>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-sky-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/destinations" className="hover:text-sky-400 transition-colors">Destinations</Link>
              </li>
              <li>
                <Link to="/packages" className="hover:text-sky-400 transition-colors">Travel Packages</Link>
              </li>
              <li>
                <Link to="/ai-guide" className="hover:text-emerald-400 transition-colors text-emerald-400 font-medium">AI Travel Guide</Link>
              </li>
              <li>
                <Link to="/trip-planner" className="hover:text-sky-400 transition-colors">My Trip Planner</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Destination Categories */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 tracking-wide">Top Categories</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/destinations?category=Hill+Stations" className="hover:text-sky-400 transition-colors">Hill Stations</Link>
              </li>
              <li>
                <Link to="/destinations?category=Beaches" className="hover:text-sky-400 transition-colors">Beaches</Link>
              </li>
              <li>
                <Link to="/destinations?category=Historical" className="hover:text-sky-400 transition-colors">Historical Forts & Palaces</Link>
              </li>
              <li>
                <Link to="/destinations?category=Religious" className="hover:text-sky-400 transition-colors">Religious & Spiritual</Link>
              </li>
              <li>
                <Link to="/destinations?category=Adventure" className="hover:text-sky-400 transition-colors">Adventure & Trekking</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Support */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4 tracking-wide">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Travel Hub Tower, New Agra, Agra, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+91 9557716431</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>support@tourtravelsguide.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        {/* <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Tour & Travels Guide. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Sitemap</a>
          </div>
        </div> */}
      </div>
    </footer>
  );
}
