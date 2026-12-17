/**
 * Real-time 3D Globe & India Travel Route Projection Engine
 * Renders a depth-sorted holographic 3D sphere, tilted orbital rings,
 * Indian destination nodes with labels, animated great-circle flight arcs, and 3D stardust.
 */

const DEG_TO_RAD = Math.PI / 180;

export const INDIA_HUBS = [
  { name: 'Delhi', lat: 28.61, lon: 77.21, color: '#ff6b6b' },
  { name: 'Leh', lat: 34.15, lon: 77.58, color: '#818cf8' },
  { name: 'Jaipur', lat: 26.91, lon: 75.79, color: '#feca57' },
  { name: 'Agra', lat: 27.18, lon: 78.01, color: '#ff6b6b' },
  { name: 'Varanasi', lat: 25.32, lon: 82.97, color: '#feca57' },
  { name: 'Goa', lat: 15.3, lon: 74.12, color: '#1dd1a1' },
  { name: 'Munnar', lat: 10.09, lon: 77.06, color: '#1dd1a1' },
  { name: 'Hampi', lat: 15.34, lon: 76.46, color: '#feca57' }
];

const ROUTE_PAIRS = [
  [0, 1], // Delhi -> Leh
  [0, 3], // Delhi -> Agra
  [3, 2], // Agra -> Jaipur
  [0, 4], // Delhi -> Varanasi
  [2, 5], // Jaipur -> Goa
  [5, 7], // Goa -> Hampi
  [7, 6], // Hampi -> Munnar
  [4, 6]  // Varanasi -> Munnar
];

const ORBIT_RINGS = [
  { tiltX: 0.42, tiltZ: -0.35, speed: 0.65, radiusMul: 1.24, color: 'rgba(255, 107, 107, 0.42)', nodeColor: '#ff6b6b' },
  { tiltX: -0.58, tiltZ: 0.48, speed: -0.48, radiusMul: 1.38, color: 'rgba(254, 202, 87, 0.34)', nodeColor: '#feca57' },
  { tiltX: 0.85, tiltZ: 0.22, speed: 0.36, radiusMul: 1.52, color: 'rgba(29, 209, 161, 0.30)', nodeColor: '#1dd1a1' }
];

function fract(value) {
  return value - Math.floor(value);
}

/** Converts geographic lat/lon (centered around India 77.5E, 21N) into 3D sphere coordinates. */
function latLonToVec3(lat, lon, radius) {
  const phi = (lat - 18) * DEG_TO_RAD;
  const theta = (lon - 77.5) * DEG_TO_RAD;
  const cosPhi = Math.cos(phi);
  return {
    x: radius * cosPhi * Math.sin(theta),
    y: -radius * Math.sin(phi),
    z: radius * cosPhi * Math.cos(theta)
  };
}

/** Rotates a 3D point around Y then X and projects to 2D canvas coordinates. */
function project3D(x, y, z, rx, ry, fov, cx, cy) {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  const depth = fov + z2;
  const scale = depth > 20 ? fov / depth : 0.01;
  return {
    px: cx + x1 * scale,
    py: cy + y2 * scale,
    z: z2,
    scale
  };
}

/** Builds a Fibonacci-distributed 3D sphere lattice and symmetric 3D stardust. */
export function createGlobeSceneData() {
  const spherePoints = [];
  const count = 260;
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    spherePoints.push({
      x: Math.cos(theta) * r,
      y,
      z: Math.sin(theta) * r,
      accent: i % 11 === 0 ? '#feca57' : i % 7 === 0 ? '#ff6b6b' : '#1dd1a1'
    });
  }

  const stardust = Array.from({ length: 72 }, (_, i) => ({
    x: fract(Math.sin(i * 12.9898) * 43758.5453) * 2 - 1,
    y: fract(Math.sin(i * 78.233) * 19341.123) * 2 - 1,
    z: fract(Math.sin(i * 45.164) * 28491.771) * 2 - 1,
    size: 0.9 + (i % 4) * 0.5,
    speed: 0.2 + (i % 5) * 0.08,
    color: i % 3 === 0 ? '#feca57' : i % 2 === 0 ? '#ff6b6b' : '#818cf8'
  }));

  return { spherePoints, stardust };
}

/** Renders one frame of the 3D globe, flight arcs, orbital rings, and stardust. */
export function renderGlobeFrame(ctx, width, height, rawElapsedSec, pointer, sceneData, options = {}) {
  const {
    centerYRatio = 0.43,
    radiusBase = 0.24,
    radiusGrow = 0.06,
    showLabels = true
  } = options;
  const elapsedSec = Math.max(0, rawElapsedSec);
  const cx = width * 0.5;
  const cy = height * centerYRatio;
  const minDim = Math.min(width, height);
  const introEase = 1 - Math.pow(1 - Math.min(1, elapsedSec / 1.15), 3);
  const radius = minDim * (radiusBase + radiusGrow * introEase);
  const fov = minDim * 1.35;

  // Smooth continuous 3D camera sweep + interactive pointer parallax
  const ry = Math.sin(elapsedSec * 0.65) * 0.52 + elapsedSec * 0.22 + pointer.x * 0.35;
  const rx = 0.16 + Math.cos(elapsedSec * 0.45) * 0.09 + pointer.y * 0.25;

  ctx.clearRect(0, 0, width, height);

  // Volumetric atmospheric glow behind the 3D globe
  const glow = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius * 2.0);
  glow.addColorStop(0, 'rgba(29, 209, 161, 0.18)');
  glow.addColorStop(0.45, 'rgba(129, 140, 248, 0.12)');
  glow.addColorStop(0.75, 'rgba(255, 107, 107, 0.07)');
  glow.addColorStop(1, 'rgba(5, 8, 17, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // 1. 3D Stardust volume
  for (const star of sceneData.stardust) {
    const p = project3D(
      star.x * radius * 2.2,
      star.y * radius * 1.8,
      star.z * radius * 2.2,
      rx * 0.6,
      ry * 0.45 + elapsedSec * star.speed * 0.2,
      fov,
      cx,
      cy
    );
    const alpha = Math.max(0.08, Math.min(0.7, (p.scale - 0.5) * 0.9));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = star.color;
    ctx.beginPath();
    ctx.arc(p.px, p.py, Math.max(0.6, star.size * p.scale), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 2. Wireframe latitude & longitude meridian rings
  ctx.lineWidth = 1;
  for (let lat = -60; lat <= 60; lat += 30) {
    const y = -radius * Math.sin(lat * DEG_TO_RAD);
    const ringR = radius * Math.cos(lat * DEG_TO_RAD);
    ctx.beginPath();
    for (let step = 0; step <= 48; step++) {
      const a = (step / 48) * Math.PI * 2;
      const p = project3D(Math.cos(a) * ringR, y, Math.sin(a) * ringR, rx, ry, fov, cx, cy);
      if (step === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    }
    ctx.strokeStyle = lat === 0 ? 'rgba(29, 209, 161, 0.24)' : 'rgba(148, 163, 184, 0.1)';
    ctx.stroke();
  }

  for (let lon = 0; lon < 180; lon += 45) {
    const rad = lon * DEG_TO_RAD;
    ctx.beginPath();
    for (let step = 0; step <= 48; step++) {
      const a = (step / 48) * Math.PI * 2;
      const x = radius * Math.cos(a) * Math.sin(rad);
      const y = radius * Math.sin(a);
      const z = radius * Math.cos(a) * Math.cos(rad);
      const p = project3D(x, y, z, rx, ry, fov, cx, cy);
      if (step === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    }
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.stroke();
  }

  // 3. Depth-sorted Fibonacci globe nodes
  const projectedDots = sceneData.spherePoints.map((pt) => {
    const p = project3D(pt.x * radius, pt.y * radius, pt.z * radius, rx, ry, fov, cx, cy);
    return { ...p, accent: pt.accent };
  });
  projectedDots.sort((a, b) => b.z - a.z);

  for (const dot of projectedDots) {
    const frontFactor = Math.max(0.08, Math.min(1, (radius - dot.z) / (2 * radius)));
    ctx.globalAlpha = 0.14 + frontFactor * 0.72;
    ctx.fillStyle = frontFactor > 0.62 ? dot.accent : '#64748b';
    ctx.beginPath();
    ctx.arc(dot.px, dot.py, Math.max(0.8, (1.1 + frontFactor * 1.4) * dot.scale), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 4. 3D Tilted Orbital Rings & Satellites
  for (const ring of ORBIT_RINGS) {
    const ringR = radius * ring.radiusMul;
    const cosTX = Math.cos(ring.tiltX);
    const sinTX = Math.sin(ring.tiltX);
    const cosTZ = Math.cos(ring.tiltZ);
    const sinTZ = Math.sin(ring.tiltZ);

    const transformRingPoint = (angle) => {
      const lx = Math.cos(angle) * ringR;
      const lz = Math.sin(angle) * ringR;
      const y1 = -lz * sinTX;
      const z1 = lz * cosTX;
      const x2 = lx * cosTZ - y1 * sinTZ;
      const y2 = lx * sinTZ + y1 * cosTZ;
      return project3D(x2, y2, z1, rx * 0.5, ry * 0.3, fov, cx, cy);
    };

    ctx.beginPath();
    for (let s = 0; s <= 72; s++) {
      const p = transformRingPoint((s / 72) * Math.PI * 2);
      if (s === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    }
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = 1.35;
    ctx.stroke();

    const sat = transformRingPoint(elapsedSec * ring.speed);
    ctx.fillStyle = ring.nodeColor;
    ctx.shadowColor = ring.nodeColor;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(sat.px, sat.py, 3.6 * sat.scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // 5. Indian City Nodes & Great-Circle 3D Flight Arcs
  const hubVectors = INDIA_HUBS.map((hub) => latLonToVec3(hub.lat, hub.lon, radius * 1.01));

  ROUTE_PAIRS.forEach(([fromIdx, toIdx], idx) => {
    const start = hubVectors[fromIdx];
    const end = hubVectors[toIdx];
    const segments = 28;
    const arcPoints = [];

    for (let s = 0; s <= segments; s++) {
      const t = s / segments;
      const ix = start.x + (end.x - start.x) * t;
      const iy = start.y + (end.y - start.y) * t;
      const iz = start.z + (end.z - start.z) * t;
      const len = Math.hypot(ix, iy, iz) || 1;
      const lift = 1 + Math.sin(t * Math.PI) * 0.28;
      const elevatedR = (radius * 1.01 * lift) / len;
      arcPoints.push(project3D(ix * elevatedR, iy * elevatedR, iz * elevatedR, rx, ry, fov, cx, cy));
    }

    ctx.beginPath();
    arcPoints.forEach((pt, i) => {
      if (i === 0) ctx.moveTo(pt.px, pt.py);
      else ctx.lineTo(pt.px, pt.py);
    });
    const arcGrad = ctx.createLinearGradient(
      arcPoints[0].px,
      arcPoints[0].py,
      arcPoints[arcPoints.length - 1].px,
      arcPoints[arcPoints.length - 1].py
    );
    arcGrad.addColorStop(0, 'rgba(255, 107, 107, 0.78)');
    arcGrad.addColorStop(0.5, 'rgba(254, 202, 87, 0.95)');
    arcGrad.addColorStop(1, 'rgba(29, 209, 161, 0.82)');
    ctx.strokeStyle = arcGrad;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Safe non-negative modulo for animated comet travel along each 3D route
    const progress = (((elapsedSec * 0.55 + idx * 0.13) % 1) + 1) % 1;
    const exactIndex = progress * segments;
    const i0 = Math.max(0, Math.min(segments - 1, Math.floor(exactIndex)));
    const i1 = Math.min(segments, i0 + 1);
    const frac = exactIndex - i0;
    const cometX = arcPoints[i0].px + (arcPoints[i1].px - arcPoints[i0].px) * frac;
    const cometY = arcPoints[i0].py + (arcPoints[i1].py - arcPoints[i0].py) * frac;

    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = '#feca57';
    ctx.shadowBlur = 16;
    ctx.beginPath();
    ctx.arc(cometX, cometY, 3.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  // 6. Pulsing 3D City Beacons & Labels
  ctx.font = '600 10px Outfit, Inter, sans-serif';
  hubVectors.forEach((vec, idx) => {
    const hub = INDIA_HUBS[idx];
    const p = project3D(vec.x, vec.y, vec.z, rx, ry, fov, cx, cy);
    if (p.z > radius * 0.3) return;

    const pulse = (((elapsedSec * 1.6 + idx * 0.35) % 1) + 1) % 1;
    ctx.strokeStyle = hub.color;
    ctx.globalAlpha = (1 - pulse) * 0.7;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(p.px, p.py, (3 + pulse * 12) * p.scale, 0, Math.PI * 2);
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.fillStyle = hub.color;
    ctx.shadowColor = hub.color;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(p.px, p.py, 3.6 * p.scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    if (showLabels && p.z < -radius * 0.1) {
      ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
      ctx.fillText(hub.name, p.px + 6, p.py + 3);
    }
  });
}
