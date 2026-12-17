/**
 * Real-time 3D Globe & India Travel Route Projection Engine
 * Renders a depth-sorted holographic 3D sphere, tilted orbital rings,
 * Indian destination nodes, animated great-circle flight arcs, and 3D stardust.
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
  { tiltX: 0.42, tiltZ: -0.35, speed: 0.45, radiusMul: 1.24, color: 'rgba(255, 107, 107, 0.38)', nodeColor: '#ff6b6b' },
  { tiltX: -0.58, tiltZ: 0.48, speed: -0.32, radiusMul: 1.38, color: 'rgba(254, 202, 87, 0.30)', nodeColor: '#feca57' },
  { tiltX: 0.85, tiltZ: 0.22, speed: 0.26, radiusMul: 1.52, color: 'rgba(29, 209, 161, 0.26)', nodeColor: '#1dd1a1' }
];

/** Converts geographic lat/lon (centered around India 77.5E, 21N) into 3D unit sphere coordinates. */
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

/** Builds a Fibonacci-distributed 3D sphere lattice for smooth volumetric coverage. */
export function createGlobeSceneData() {
  const spherePoints = [];
  const count = 240;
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

  const stardust = Array.from({ length: 68 }, (_, i) => ({
    x: (Math.sin(i * 12.9898) * 43758.5453 % 1) * 2 - 1,
    y: (Math.sin(i * 78.233) * 19341.123 % 1) * 2 - 1,
    z: (Math.sin(i * 45.164) * 28491.771 % 1) * 2 - 1,
    size: 0.8 + (i % 4) * 0.55,
    speed: 0.15 + (i % 5) * 0.06,
    color: i % 3 === 0 ? '#feca57' : i % 2 === 0 ? '#ff6b6b' : '#818cf8'
  }));

  return { spherePoints, stardust };
}

/** Renders one frame of the 3D globe, flight arcs, orbital rings, and stardust. */
export function renderGlobeFrame(ctx, width, height, elapsedSec, pointer, sceneData) {
  const cx = width * 0.5;
  const cy = height * 0.48;
  const minDim = Math.min(width, height);
  const introEase = 1 - Math.pow(1 - Math.min(1, elapsedSec / 1.15), 3);
  const radius = minDim * (0.23 + 0.05 * introEase);
  const fov = minDim * 1.35;

  // Smooth camera rotation + interactive pointer tilt
  const ry = Math.sin(elapsedSec * 0.55) * 0.48 + elapsedSec * 0.12 + pointer.x * 0.35;
  const rx = 0.16 + Math.cos(elapsedSec * 0.4) * 0.08 + pointer.y * 0.25;

  ctx.clearRect(0, 0, width, height);

  // Volumetric atmospheric glow behind the 3D globe
  const glow = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius * 1.9);
  glow.addColorStop(0, 'rgba(29, 209, 161, 0.16)');
  glow.addColorStop(0.45, 'rgba(129, 140, 248, 0.11)');
  glow.addColorStop(0.75, 'rgba(255, 107, 107, 0.06)');
  glow.addColorStop(1, 'rgba(5, 8, 17, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // 1. 3D Stardust volume
  for (const star of sceneData.stardust) {
    const p = project3D(
      star.x * radius * 2.1,
      star.y * radius * 1.8,
      star.z * radius * 2.1,
      rx * 0.6,
      ry * 0.4 + elapsedSec * star.speed * 0.15,
      fov,
      cx,
      cy
    );
    const alpha = Math.max(0.08, Math.min(0.65, (p.scale - 0.55) * 0.9));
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
    ctx.strokeStyle = lat === 0 ? 'rgba(29, 209, 161, 0.22)' : 'rgba(148, 163, 184, 0.08)';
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
    ctx.globalAlpha = 0.12 + frontFactor * 0.65;
    ctx.fillStyle = frontFactor > 0.62 ? dot.accent : '#64748b';
    ctx.beginPath();
    ctx.arc(dot.px, dot.py, Math.max(0.8, (1.1 + frontFactor * 1.35) * dot.scale), 0, Math.PI * 2);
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
      // Tilt around X then Z
      const y1 = -lz * sinTX;
      const z1 = lz * cosTX;
      const x2 = lx * cosTZ - y1 * sinTZ;
      const y2 = lx * sinTZ + y1 * cosTZ;
      return project3D(x2, y2, z1, rx * 0.5, ry * 0.25, fov, cx, cy);
    };

    ctx.beginPath();
    for (let s = 0; s <= 72; s++) {
      const p = transformRingPoint((s / 72) * Math.PI * 2);
      if (s === 0) ctx.moveTo(p.px, p.py);
      else ctx.lineTo(p.px, p.py);
    }
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Orbiting satellite beacon
    const satAngle = elapsedSec * ring.speed;
    const sat = transformRingPoint(satAngle);
    ctx.fillStyle = ring.nodeColor;
    ctx.shadowColor = ring.nodeColor;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(sat.px, sat.py, 3.2 * sat.scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  // 5. Indian City Nodes & Great-Circle 3D Flight Arcs
  const hubVectors = INDIA_HUBS.map((hub) => latLonToVec3(hub.lat, hub.lon, radius * 1.01));

  ROUTE_PAIRS.forEach(([fromIdx, toIdx], idx) => {
    const start = hubVectors[fromIdx];
    const end = hubVectors[toIdx];
    const segments = 26;
    const arcPoints = [];

    for (let s = 0; s <= segments; s++) {
      const t = s / segments;
      const ix = start.x + (end.x - start.x) * t;
      const iy = start.y + (end.y - start.y) * t;
      const iz = start.z + (end.z - start.z) * t;
      const len = Math.hypot(ix, iy, iz) || 1;
      const lift = 1 + Math.sin(t * Math.PI) * 0.24;
      const elevatedR = (radius * 1.01 * lift) / len;
      arcPoints.push(project3D(ix * elevatedR, iy * elevatedR, iz * elevatedR, rx, ry, fov, cx, cy));
    }

    // Arc path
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
    arcGrad.addColorStop(0, 'rgba(255, 107, 107, 0.72)');
    arcGrad.addColorStop(0.5, 'rgba(254, 202, 87, 0.92)');
    arcGrad.addColorStop(1, 'rgba(29, 209, 161, 0.75)');
    ctx.strokeStyle = arcGrad;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Animated flight comet moving along each 3D route
    const progress = (elapsedSec * 0.42 + idx * 0.14) % 1;
    const exactIndex = progress * segments;
    const i0 = Math.floor(exactIndex);
    const i1 = Math.min(segments, i0 + 1);
    const frac = exactIndex - i0;
    const cometX = arcPoints[i0].px + (arcPoints[i1].px - arcPoints[i0].px) * frac;
    const cometY = arcPoints[i0].py + (arcPoints[i1].py - arcPoints[i0].py) * frac;

    ctx.fillStyle = '#ffffff';
    ctx.shadowColor = '#feca57';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(cometX, cometY, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  });

  // 6. Pulsing 3D City Beacons
  hubVectors.forEach((vec, idx) => {
    const hub = INDIA_HUBS[idx];
    const p = project3D(vec.x, vec.y, vec.z, rx, ry, fov, cx, cy);
    if (p.z > radius * 0.25) return; // Hide beacons when rotated far behind globe

    const pulse = (elapsedSec * 1.4 + idx * 0.35) % 1;
    ctx.strokeStyle = hub.color;
    ctx.globalAlpha = (1 - pulse) * 0.65;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(p.px, p.py, (3 + pulse * 10) * p.scale, 0, Math.PI * 2);
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.fillStyle = hub.color;
    ctx.shadowColor = hub.color;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(p.px, p.py, 3.3 * p.scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  });
}
