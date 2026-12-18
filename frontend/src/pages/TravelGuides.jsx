import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { TRAVEL_GUIDES, INDIA_TRAVEL_ESSENTIALS } from '../data/travelGuides';
import Tilt3DCard from '../components/Tilt3DCard';
import Globe3DWidget from '../components/Globe3DWidget';

const CATEGORIES = ['All', 'Heritage', 'Nature', 'Adventure', 'Spiritual', 'Coastal'];

const TravelGuides = ({ isHome = false }) => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const selectedGuide = slug ? TRAVEL_GUIDES.find((g) => g.slug === slug) : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const filteredGuides =
    selectedCategory === 'All'
      ? TRAVEL_GUIDES
      : TRAVEL_GUIDES.filter((guide) => guide.category === selectedCategory);

  const handlePlanThisDestination = (guideTitle) => {
    localStorage.setItem('prefilled_dest', guideTitle.split(':')[0]);
    navigate(user ? '/dashboard' : '/login');
  };

  if (selectedGuide) {
    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 animate-fade-in">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/guides"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition"
          >
            <i className="fa-solid fa-arrow-left text-sunsetCoral"></i>
            Back to All Travel Guides
          </Link>
          <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sunsetCoral/15 text-sunsetCoral border border-sunsetCoral/25">
            {selectedGuide.category} • {selectedGuide.region}
          </span>
        </div>

        <article className="glass-panel p-6 sm:p-8 flex flex-col gap-6">
          <header className="border-b border-[rgba(255,255,255,0.08)] pb-6 flex flex-col gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {selectedGuide.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {selectedGuide.summary}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Recommended Duration</p>
                <p className="text-sm font-bold text-white mt-0.5">{selectedGuide.duration}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Best Season</p>
                <p className="text-sm font-bold text-oceanTeal mt-0.5">{selectedGuide.bestTime}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)]">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Typical Budget</p>
                <p className="text-sm font-bold text-marigoldGold mt-0.5">{selectedGuide.budgetRange}</p>
              </div>
            </div>
          </header>

          <div className="flex flex-col gap-5">
            {selectedGuide.sections.map((section) => (
              <div key={section.heading} className="flex flex-col gap-2">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <span className="w-1.5 h-5 rounded-full bg-gradient-to-b from-sunsetCoral to-marigoldGold"></span>
                  {section.heading}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)]">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-marigoldGold mb-2.5 flex items-center gap-2">
                <i className="fa-solid fa-location-dot"></i>
                Key Highlights
              </h3>
              <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-slate-300">
                {selectedGuide.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <i className="fa-solid fa-check text-oceanTeal text-xs mt-1"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/40 border border-[rgba(255,255,255,0.06)]">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-sunsetCoral mb-2.5 flex items-center gap-2">
                <i className="fa-solid fa-utensils"></i>
                Regional Foods to Try
              </h3>
              <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-slate-300">
                {selectedGuide.localFood.map((food) => (
                  <li key={food} className="flex items-start gap-2">
                    <i className="fa-solid fa-bowl-food text-marigoldGold text-xs mt-1"></i>
                    <span>{food}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-royalIndigo mb-2 flex items-center gap-2">
              <i className="fa-solid fa-lightbulb"></i>
              Practical Tips Before You Go
            </h3>
            <ul className="flex flex-col gap-1.5 text-xs sm:text-sm text-slate-300">
              {selectedGuide.travelTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <span className="text-royalIndigo font-bold">•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[rgba(255,255,255,0.08)]">
            <p className="text-xs text-slate-400">
              Want a day-by-day custom itinerary &amp; INR expense breakdown for this route?
            </p>
            <button
              onClick={() => handlePlanThisDestination(selectedGuide.title)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sunsetCoral to-marigoldGold text-white text-xs font-extrabold uppercase tracking-wider hover:brightness-110 transition active:scale-95 shadow-lg shadow-sunsetCoral/15"
            >
              {user ? 'Build Itinerary in Planner' : 'Sign In to Customize Trip'}
            </button>
          </div>
        </article>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-8 animate-fade-in">
      {/* Hero Banner with Interactive 3D Globe Showcase */}
      <div className="glass-panel p-6 sm:p-10 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-sunsetCoral/15 border border-sunsetCoral/25 text-sunsetCoral text-[11px] font-extrabold uppercase tracking-wider">
              <i className="fa-solid fa-compass"></i>
              {isHome ? 'Smart Travel Planning Across India' : 'Original Destination Guides'}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              Plan Authentic Journeys Across India with{' '}
              <span className="gradient-text-accent">Clarity &amp; Realistic Budgets</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              India Tour Planner combines curated regional travel guides, realistic INR budget breakdowns, interactive
              route mapping, and intelligent itinerary building so you can explore India’s heritage cities, Himalayan
              passes, coastal towns, and backwaters without guesswork.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={user ? '/dashboard' : '/login'}
                className="btn-3d-shine px-5 py-2.5 rounded-xl bg-gradient-to-r from-sunsetCoral to-marigoldGold text-white text-xs font-extrabold uppercase tracking-wider hover:brightness-110 transition active:scale-95 shadow-lg shadow-sunsetCoral/15"
              >
                {user ? 'Open Trip Planner' : 'Sign In & Plan Trip'}
              </Link>
              {!user && (
                <Link
                  to="/signup"
                  className="px-5 py-2.5 rounded-xl bg-slate-900 border border-[rgba(255,255,255,0.1)] text-slate-200 hover:text-white hover:bg-slate-800 text-xs font-bold uppercase tracking-wider transition"
                >
                  Create Free Account
                </Link>
              )}
              <Link
                to="/about"
                className="px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-white transition"
              >
                How It Works →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full rounded-2xl bg-[#060913]/65 border border-[rgba(255,255,255,0.08)] overflow-hidden">
              <Globe3DWidget className="h-56 sm:h-64" />
              <div className="pointer-events-none absolute top-3 left-3 float-3d-slow px-2.5 py-1 rounded-full bg-slate-950/75 border border-white/10 backdrop-blur-md text-[10px] font-bold text-marigoldGold">
                <i className="fa-solid fa-plane-departure mr-1.5 text-sunsetCoral"></i>
                8+ Live Route Hubs
              </div>
              <div className="pointer-events-none absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/75 border border-white/10 backdrop-blur-md text-[10px] font-bold text-oceanTeal">
                Move cursor to tilt 3D
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">Curated India Travel Guides</h2>
            <p className="text-xs sm:text-sm text-slate-400">
              In-depth route timing, transport logistics, regional cuisine, and budget insights for popular circuits.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                  selectedCategory === category
                    ? 'bg-sunsetCoral text-white shadow-md shadow-sunsetCoral/20'
                    : 'bg-slate-900/60 border border-[rgba(255,255,255,0.08)] text-slate-300 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGuides.map((guide, idx) => (
            <motion.div
              key={guide.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.05, ease: 'easeOut' }}
            >
              <Tilt3DCard intensity={6} className="rounded-2xl h-full">
              <article className="glass-panel card-3d-lift h-full p-5 flex flex-col justify-between gap-4 hover:border-sunsetCoral/30">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                    <span className="px-2.5 py-1 rounded-full bg-sunsetCoral/15 text-sunsetCoral uppercase tracking-wider">
                      {guide.category}
                    </span>
                    <span className="text-slate-400">{guide.duration}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                    <Link to={`/guides/${guide.slug}`} className="hover:text-sunsetCoral transition">
                      {guide.title}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{guide.summary}</p>
                  <div className="text-xs text-slate-400 flex flex-col gap-1 pt-1">
                    <span>
                      <strong className="text-slate-200">Best time:</strong> {guide.bestTime}
                    </span>
                    <span>
                      <strong className="text-slate-200">Budget:</strong> {guide.budgetRange}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[rgba(255,255,255,0.06)] flex items-center justify-between">
                  <Link
                    to={`/guides/${guide.slug}`}
                    className="text-xs font-extrabold uppercase tracking-wider text-oceanTeal hover:text-white transition inline-flex items-center gap-1.5"
                  >
                    Read Full Guide <i className="fa-solid fa-arrow-right text-[10px]"></i>
                  </Link>
                  <span className="text-[11px] text-slate-400">{guide.region}</span>
                </div>
              </article>
            </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* India Travel Essentials */}
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-white">India Travel Planning Essentials</h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Key practical tips to keep your intercity transfers, finances, and seasonal planning smooth.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INDIA_TRAVEL_ESSENTIALS.map((item) => (
            <Tilt3DCard key={item.title} intensity={7} className="rounded-2xl">
              <div className="glass-panel card-3d-lift h-full p-5 flex flex-col gap-2.5">
                <div className={`text-lg ${item.color}`}>
                  <i className={`fa-solid ${item.icon}`}></i>
                </div>
                <h3 className="text-sm font-extrabold text-white">{item.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            </Tilt3DCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TravelGuides;
