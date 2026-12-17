import React from 'react';

/**
 * Animated multi-color aurora glow & sweeping top border beam
 * placed inside glassmorphic cards without clipping dropdowns.
 */
const CardAuroraBackdrop = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-0"
  >
    <div className="aurora-blob-a absolute -top-16 -left-16 w-56 h-56 rounded-full bg-sunsetCoral/20 blur-3xl" />
    <div className="aurora-blob-b absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-oceanTeal/15 blur-3xl" />
    <div className="absolute top-0 inset-x-0 h-[1.5px] overflow-hidden">
      <div className="border-beam-sweep w-1/2 h-full bg-gradient-to-r from-transparent via-marigoldGold/80 to-transparent" />
    </div>
  </div>
);

export default CardAuroraBackdrop;
