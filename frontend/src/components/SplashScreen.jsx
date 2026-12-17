import React, { useState, useEffect, useRef } from 'react';
import { createGlobeSceneData, renderGlobeFrame } from '../utils/globe3d';

const ROUTE_STOP_LABELS = [
  'New Delhi',
  'Agra',
  'Jaipur',
  'Leh-Ladakh',
  'Varanasi',
  'Goa',
  'Munnar'
];

const DURATION_MS = 4800;

const SplashScreen = ({ onComplete }) => {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const completedRef = useRef(false);

  const handleFinish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsFadingOut(true);
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 650);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const sceneData = createGlobeSceneData();
    const startTime = performance.now();
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const animate = (now) => {
      const elapsedMs = now - startTime;
      const elapsedSec = elapsedMs / 1000;

      // Smooth pointer interpolation
      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.08;

      renderGlobeFrame(
        ctx,
        window.innerWidth,
        window.innerHeight,
        elapsedSec,
        pointerRef.current,
        sceneData
      );

      const pct = Math.min(100, Math.round((elapsedMs / DURATION_MS) * 100));
      setProgress(pct);

      if (elapsedMs >= DURATION_MS && !completedRef.current) {
        handleFinish();
        return;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handlePointerMove = (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    pointerRef.current.targetX = nx;
    pointerRef.current.targetY = ny;
    setTilt({ x: -ny * 7, y: nx * 9 });
  };

  const activeStopIndex = Math.min(
    ROUTE_STOP_LABELS.length - 1,
    Math.floor((progress / 100) * ROUTE_STOP_LABELS.length)
  );

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`splash-3d-root fixed inset-0 z-[9999] flex flex-col items-center justify-between overflow-hidden select-none transition-all duration-700 ease-out bg-[#050811] ${
        isFadingOut ? 'opacity-0 scale-110 blur-sm pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Ambient Volumetric Aurora Backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, rgba(255, 107, 107, 0.14), transparent 45%), radial-gradient(circle at 80% 75%, rgba(29, 209, 161, 0.14), transparent 45%), radial-gradient(circle at 50% 50%, rgba(129, 140, 248, 0.1), transparent 60%)'
        }}
      />

      {/* Real-time 3D Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Top Bar with Brand Badge & Skip Button */}
      <div className="relative z-20 w-full flex items-center justify-between px-5 sm:px-8 pt-[max(1.25rem,env(safe-area-inset-top))] pb-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-oceanTeal">
          <span className="w-1.5 h-1.5 rounded-full bg-oceanTeal animate-pulse"></span>
          3D Interactive Route Engine
        </div>

        <button
          onClick={handleFinish}
          className="text-[11px] font-bold uppercase tracking-widest text-slate-200 hover:text-white px-4 py-1.5 rounded-full border border-white/15 hover:border-sunsetCoral/60 bg-slate-900/60 hover:bg-slate-800/80 backdrop-blur-md transition-all active:scale-95 shadow-lg"
        >
          Skip ➔
        </button>
      </div>

      {/* Center 3D Perspective Holographic Emblem & Typography */}
      <div
        className="relative z-10 flex-1 w-full flex flex-col items-center justify-center px-4 text-center pointer-events-none"
        style={{ perspective: '1200px' }}
      >
        <div
          className="flex flex-col items-center gap-5 transition-transform duration-200 ease-out splash-3d-enter"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Floating 3D Medallion with Orbital Halo */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border border-marigoldGold/40 splash-orbit-spin shadow-[0_0_35px_rgba(255,107,107,0.35)]" />
            <div className="absolute inset-1.5 rounded-full border border-dashed border-oceanTeal/45 splash-orbit-reverse" />
            <div
              className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#fbf7f4]/95 p-1.5 shadow-2xl border border-amber-400/40 flex items-center justify-center"
              style={{ transform: 'translateZ(36px)' }}
            >
              <img
                src="/app-icon.png"
                alt="India Tour Planner"
                className="w-full h-full object-contain"
                draggable="false"
              />
            </div>
          </div>

          {/* 3D Layered Glass Title */}
          <div
            className="px-6 py-4 rounded-2xl bg-[#080b11]/55 border border-white/10 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.6)] flex flex-col items-center gap-1.5"
            style={{ transform: 'translateZ(24px)' }}
          >
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              India <span className="gradient-text-accent">Tour Planner</span>
            </h1>
            <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-slate-300">
              Explore Heritage • Mountains • Coastlines
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Route Telemetry & Smooth Progress Bar */}
      <div className="relative z-20 w-full max-w-md px-6 pb-[max(2rem,env(safe-area-inset-bottom))] flex flex-col items-center gap-2.5">
        <div className="w-full flex items-center justify-between text-[11px] font-bold tracking-wider uppercase text-slate-300">
          <span className="flex items-center gap-2">
            <i className="fa-solid fa-location-crosshairs text-sunsetCoral"></i>
            Routing: <span className="text-marigoldGold">{ROUTE_STOP_LABELS[activeStopIndex]}</span>
          </span>
          <span className="text-slate-400 tabular-nums">{progress}%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden backdrop-blur-sm">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sunsetCoral via-marigoldGold to-oceanTeal transition-[width] duration-100 ease-linear shadow-[0_0_12px_rgba(254,202,87,0.6)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
