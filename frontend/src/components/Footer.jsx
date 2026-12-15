import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full border-t border-[rgba(255,255,255,0.08)] bg-[#080b11]/80 backdrop-blur-md px-4 sm:px-6 py-6 mt-auto pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
          <span className="font-bold text-slate-200">India Tour Planner</span>
          <span className="hidden sm:inline text-slate-600">•</span>
          <span>Curated India Travel Guides, Itineraries &amp; Budget Estimates</span>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 font-semibold">
          <Link to="/guides" className="hover:text-white transition">
            Travel Guides
          </Link>
          <Link to="/about" className="hover:text-white transition">
            About Us
          </Link>
          <Link to="/contact" className="hover:text-white transition">
            Contact Us
          </Link>
          <Link to="/privacy-policy" className="hover:text-white transition">
            Privacy Policy
          </Link>
        </nav>

        <p className="text-[11px] text-slate-500">© 2026 India Tour Planner</p>
      </div>
    </footer>
  );
};

export default Footer;
