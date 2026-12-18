import React from 'react';

/**
 * Branded loading screen shown strictly during genuine async loading
 * (lazy route chunk fetches or initial session verification) with zero artificial delays.
 */
const BrandedLoader = ({ message = 'Loading India Tour Planner...' }) => (
  <div className="flex flex-col items-center justify-center min-h-[65vh] px-4 text-center gap-4">
    <div className="relative w-14 h-14 flex items-center justify-center">
      <div className="absolute inset-0 rounded-2xl border-2 border-sunsetCoral/30 border-t-sunsetCoral animate-spin" />
      <img
        src="/app-icon.png"
        alt="India Tour Planner"
        className="w-10 h-10 rounded-xl object-contain p-0.5 bg-[#fbf7f4]"
      />
    </div>
    <div className="flex flex-col gap-1">
      <p className="text-sm font-extrabold tracking-tight text-white">
        India <span className="gradient-text-accent">Tour Planner</span>
      </p>
      <p className="text-xs font-semibold text-slate-400">{message}</p>
    </div>
  </div>
);

export default BrandedLoader;
