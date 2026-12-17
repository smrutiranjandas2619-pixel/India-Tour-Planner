import React, { useEffect, useRef } from 'react';

const PALETTE = ['#ff6b6b', '#feca57', '#1dd1a1', '#818cf8'];

function createNodes(count) {
  return Array.from({ length: count }, (_, i) => ({
    x: (Math.random() - 0.5) * 1.9,
    y: (Math.random() - 0.5) * 1.9,
    z: Math.random() * 1.6 + 0.2,
    vx: (Math.random() - 0.5) * 0.045,
    vy: (Math.random() - 0.5) * 0.035,
    vz: -0.05 - Math.random() * 0.06,
    size: 1.5 + (i % 3) * 0.85,
    color: PALETTE[i % PALETTE.length]
  }));
}

/**
 * Full-viewport 3D Constellation, Depth Starfield & Shooting Route Comets
 * rendered behind all translucent glassmorphic cards.
 */
const Ambient3DBackground = () => {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const nodes = createNodes(54);
    let lastTime = null;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e) => {
      pointerRef.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.targetY = (e.clientY / window.innerHeight) * 2 - 1;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const animate = (now) => {
      if (lastTime === null) lastTime = now;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const t = now / 1000;

      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.05;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.05;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const scaleBase = Math.max(w, h) * 0.65;

      ctx.clearRect(0, 0, w, h);

      // Update & project 3D nodes
      const projected = nodes.map((n) => {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        n.z += n.vz * dt;

        if (n.z < 0.18) {
          n.z = 1.75;
          n.x = (Math.random() - 0.5) * 1.9;
          n.y = (Math.random() - 0.5) * 1.9;
        }
        if (n.x < -1.1 || n.x > 1.1) n.vx *= -1;
        if (n.y < -1.1 || n.y > 1.1) n.vy *= -1;

        const perspective = 1 / n.z;
        const px = cx + (n.x - pointerRef.current.x * 0.08) * scaleBase * perspective;
        const py = cy + (n.y - pointerRef.current.y * 0.08) * scaleBase * perspective;
        return { px, py, z: n.z, perspective, size: n.size, color: n.color };
      });

      // Draw glowing 3D constellation links between nearby points
      const maxDist = Math.min(w, h) * 0.23;
      ctx.lineWidth = 1;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.px < -80 || a.px > w + 80 || a.py < -80 || a.py > h + 80) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * Math.min(0.32, (2 - (a.z + b.z) * 0.5) * 0.2);
            if (alpha > 0.02) {
              ctx.strokeStyle = `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.px, a.py);
              ctx.lineTo(b.px, b.py);
              ctx.stroke();
            }
          }
        }
      }

      // Draw glowing 3D particles
      for (const p of projected) {
        const alpha = Math.max(0.15, Math.min(0.85, (1.85 - p.z) * 0.55));
        const r = Math.max(1, p.size * p.perspective * 0.85);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;

      // Draw 2 smooth sweeping 3D comet arcs gliding across the canvas
      for (let c = 0; c < 2; c++) {
        const progress = (((t * (0.14 + c * 0.05) + c * 0.48) % 1) + 1) % 1;
        const startX = c === 0 ? -w * 0.1 : w * 1.1;
        const endX = c === 0 ? w * 1.1 : -w * 0.1;
        const baseY = h * (0.24 + c * 0.42);
        const arcLift = Math.sin(progress * Math.PI) * h * 0.16;
        const headX = startX + (endX - startX) * progress;
        const headY = baseY - arcLift;

        const tailProg = Math.max(0, progress - 0.1);
        const tailX = startX + (endX - startX) * tailProg;
        const tailY = baseY - Math.sin(tailProg * Math.PI) * h * 0.16;

        const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        grad.addColorStop(0, 'rgba(255, 107, 107, 0)');
        grad.addColorStop(0.6, c === 0 ? 'rgba(254, 202, 87, 0.45)' : 'rgba(29, 209, 161, 0.45)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.85)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = c === 0 ? '#feca57' : '#1dd1a1';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(headX, headY, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 w-full h-full pointer-events-none opacity-85"
    />
  );
};

export default Ambient3DBackground;
