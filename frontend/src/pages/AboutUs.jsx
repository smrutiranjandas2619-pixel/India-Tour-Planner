import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Tilt3DCard from '../components/Tilt3DCard';

const AboutUs = () => {
  const { user } = useAuth();

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-6 animate-fade-in">
      <div className="glass-panel p-6 sm:p-8 flex flex-col gap-5">
        <div className="flex flex-col gap-2 border-b border-[rgba(255,255,255,0.08)] pb-5">
          <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-oceanTeal/15 border border-oceanTeal/25 text-oceanTeal text-[11px] font-extrabold uppercase tracking-wider">
            <i className="fa-solid fa-map-location-dot"></i>
            About India Tour Planner
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Thoughtful Travel Planning Built for Exploring India
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            India Tour Planner is an interactive travel planning platform designed to make researching destinations,
            estimating realistic trip budgets in INR, and organizing day-wise itineraries simple and transparent.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-white">Our Mission</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Planning a trip across India often means piecing together scattered blog posts, inconsistent transport
            estimates, and seasonal guesswork. Our mission is to bring structured destination knowledge, practical route
            mapping, and transparent cost breakdowns into one reliable workspace for solo travelers, families, and small
            groups.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Tilt3DCard intensity={6} className="rounded-xl">
            <div className="card-3d-lift h-full p-4 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)] flex flex-col gap-1.5">
              <h3 className="text-sm font-extrabold text-sunsetCoral flex items-center gap-2">
                <i className="fa-solid fa-route"></i>
                Day-Wise Itinerary Builder
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Generate tailored multi-day travel plans matched to your trip duration, travel pace, transport preference,
                and accommodation tier—without clutter.
              </p>
            </div>
          </Tilt3DCard>

          <Tilt3DCard intensity={6} className="rounded-xl">
            <div className="card-3d-lift h-full p-4 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)] flex flex-col gap-1.5">
              <h3 className="text-sm font-extrabold text-marigoldGold flex items-center gap-2">
                <i className="fa-solid fa-indian-rupee-sign"></i>
                Smart Expense &amp; Split Estimator
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Estimate lodging, dining, local transport, and contingency costs clearly across budget, medium, and comfort
                styles, plus split group expenses cleanly.
              </p>
            </div>
          </Tilt3DCard>

          <Tilt3DCard intensity={6} className="rounded-xl">
            <div className="card-3d-lift h-full p-4 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)] flex flex-col gap-1.5">
              <h3 className="text-sm font-extrabold text-oceanTeal flex items-center gap-2">
                <i className="fa-solid fa-map"></i>
                Interactive Route Visualization
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Explore sightseeing spots, distance calculations, and neighborhood context directly on interactive maps
                powered by OpenStreetMap and Leaflet.
              </p>
            </div>
          </Tilt3DCard>

          <Tilt3DCard intensity={6} className="rounded-xl">
            <div className="card-3d-lift h-full p-4 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)] flex flex-col gap-1.5">
              <h3 className="text-sm font-extrabold text-royalIndigo flex items-center gap-2">
                <i className="fa-solid fa-book-open"></i>
                Original Regional Guides
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Browse practical editorial travel guides covering seasonality, rail and road connections, local cuisine,
                and respectful cultural etiquette across India.
              </p>
            </div>
          </Tilt3DCard>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-white">Editorial &amp; Accuracy Commitment</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Our destination guides and cost estimates are compiled from regional travel research and regularly reviewed
            to reflect practical seasonal windows and transport options. Because monument hours, local permits, and hotel
            tariffs can shift seasonally, we always recommend double-checking official tourism portals before final
            bookings.
          </p>
        </div>

        <div className="pt-4 border-t border-[rgba(255,255,255,0.08)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-3">
            <Link
              to="/guides"
              className="px-4 py-2 rounded-xl bg-slate-900 border border-[rgba(255,255,255,0.1)] text-xs font-bold uppercase tracking-wider text-slate-200 hover:text-white transition"
            >
              Browse Travel Guides
            </Link>
            <Link
              to="/contact"
              className="px-4 py-2 rounded-xl bg-slate-900 border border-[rgba(255,255,255,0.1)] text-xs font-bold uppercase tracking-wider text-slate-200 hover:text-white transition"
            >
              Contact Us
            </Link>
          </div>
          <Link
            to={user ? '/dashboard' : '/login'}
            className="btn-3d-shine px-5 py-2.5 rounded-xl bg-gradient-to-r from-sunsetCoral to-marigoldGold text-white text-xs font-extrabold uppercase tracking-wider hover:brightness-110 transition active:scale-95"
          >
            {user ? 'Go to Trip Planner' : 'Start Planning'}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
