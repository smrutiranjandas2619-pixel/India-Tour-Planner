import React, { useEffect, useRef } from 'react';
import { createGlobeSceneData, renderGlobeFrame } from '../utils/globe3d';

/**
 * Interactive 3D India Travel Globe widget for embedding inside pages.
 * Responds to pointer hover/drag tilt and renders at crisp devicePixelRatio.
 */
const Globe3DWidget = ({ className = 'h-64 sm:h-72', showLabels = true }) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    const sceneData = createGlobeSceneData();
    let startTime = null;
    let rafId = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(180, rect.width);
      const height = Math.max(180, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (observer) observer.observe(container);
    window.addEventListener('resize', resize);

    const animate = (now) => {
      if (startTime === null) startTime = now;
      const elapsedSec = Math.max(0, (now - startTime) / 1000);

      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.08;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.08;

      const rect = container.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        renderGlobeFrame(ctx, rect.width, rect.height, elapsedSec, pointerRef.current, sceneData, {
          centerYRatio: 0.5,
          radiusBase: 0.3,
          radiusGrow: 0.04,
          showLabels
        });
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, [showLabels]);

  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    pointerRef.current.targetX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerRef.current.targetY = ((e.clientY - rect.top) / rect.height) * 2 - 1;
  };

  const handlePointerLeave = () => {
    pointerRef.current.targetX = 0;
    pointerRef.current.targetY = 0;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative w-full overflow-hidden rounded-2xl ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
};

export default Globe3DWidget;
