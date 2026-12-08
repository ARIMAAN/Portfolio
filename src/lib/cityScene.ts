type Point = [x: number, y: number, z: number];
type Segment = [start: Point, end: Point];
type Layer = "grid" | "distant" | "windows" | "steel" | "bridge" | "gold";
type Lamp = { position: Point; warm: boolean };

const layers: Record<Layer, Segment[]> = {
  grid: [], distant: [], windows: [], steel: [], bridge: [], gold: [],
};
const lamps: Lamp[] = [];
let seed = 9182;

function random() {
  seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
  return seed / 4294967296;
}

function line(layer: Layer, start: Point, end: Point) {
  layers[layer].push([start, end]);
}

function connect(layer: Layer, points: Point[]) {
  for (let index = 1; index < points.length; index++) {
    line(layer, points[index - 1], points[index]);
  }
}

function ring(x: number, y: number, z: number, width: number, depth: number): Point[] {
  return [
    [x - width / 2, y, z], [x + width / 2, y, z],
    [x + width / 2, y, z + depth], [x - width / 2, y, z + depth],
  ];
}

function closeRing(layer: Layer, points: Point[]) {
  connect(layer, [...points, points[0]]);
}

function building(x: number, z: number, width: number, depth: number, height: number, spire: boolean) {
  const layer = spire ? "bridge" : z < 100 ? "steel" : "distant";
  const base = ring(x, -2.8, z, width, depth);
  const roof = ring(x, height, z, width, depth);
  closeRing(layer, base);
  closeRing(layer, roof);
  base.forEach((corner, index) => line(layer, corner, roof[index]));

  const floors = Math.min(18, Math.round(height / 1.5));
  for (let floor = 1; floor < floors; floor++) {
    const y = height - (height + 2.8) * floor / floors;
    closeRing(spire ? "bridge" : "windows", ring(x, y, z, width, depth));
    if (z < 148 && random() > 0.5) {
      const left = x - width * 0.37 + random() * width * 0.58;
      line("gold", [left, y + 0.3, z], [left + width * 0.07, y + 0.3, z]);
    }
  }
  for (const fraction of [-0.25, 0, 0.25]) {
    line(layer, [x + width * fraction, -2.8, z], [x + width * fraction, height, z]);
  }

  if (spire) {
    const cap = ring(x, height + 4.2, z + depth * 0.21, width * 0.58, depth * 0.58);
    closeRing("gold", cap);
    const tip: Point = [x, height + 11, z + depth / 2];
    roof.forEach((corner, index) => {
      line("bridge", corner, cap[index]);
      line("bridge", cap[index], tip);
    });
    lamps.push({ position: tip, warm: true });
  }
}

for (let x = -125; x <= 170; x += 5) {
  line("grid", [x, -3, 3], [x, -3, 265]);
}
for (let z = 4; z <= 265; z += 5.5) {
  line("grid", [-125, -3, z], [170, -3, z]);
}

for (let index = 0; index < 100; index++) {
  const side = index < 75 ? 1 : -1;
  const z = 62 + random() * 194;
  const x = 6 + side * (24 + random() * 100);
  building(x, z, 3 + random() * 7.5, 4 + random() * 7, 2.5 + random() * 18, false);
}
building(29, 69, 7.8, 9, 26, true);
building(40, 90, 10, 9.4, 29, false);
building(61, 116, 8, 8.8, 32, true);
building(26, 103, 5.2, 6, 25, false);

const trackX = (z: number) => 4 + 8 * Math.sin(z / 96);

for (const offset of [-10, -8.2, -2.4, -1.6, 1.6, 2.4, 8.2, 10]) {
  const rail: Point[] = [];
  for (let z = 7; z <= 246; z += 4) {
    rail.push([trackX(z) + offset, 0, z]);
  }
  connect(Math.abs(offset) < 3 ? "gold" : "bridge", rail);
}

for (let z = 9; z <= 213; z += 3) {
  const x = trackX(z);
  line("bridge", [x - 9.8, 0, z], [x + 9.8, 0, z]);
  if (z % 6 === 3) {
    for (const side of [-1, 1]) {
      const edge = x + side * 8.25;
      line("steel", [edge, 0, z], [edge, 0.95, z]);
      line("bridge", [edge, 0.95, z], [trackX(z + 6) + side * 8.25, 0.95, z + 6]);
      lamps.push({ position: [edge, 0.96, z], warm: true });
    }
  }
}

function arch(z: number): Point[] {
  const x = trackX(z);
  return Array.from({ length: 13 }, (_, index): Point => {
    const angle = Math.PI * index / 12;
    return [x + 9.2 * Math.cos(angle), 1 + 12.7 * Math.sin(angle), z];
  });
}

let previousArch: Point[] | undefined;
for (let z = 34; z <= 183; z += 8.5) {
  const rib = arch(z);
  connect("gold", rib);
  connect("bridge", arch(z + 0.65));
  for (const point of [rib[0], rib[12]]) {
    line("gold", point, [point[0], -2.8, point[2]]);
  }
  if (previousArch) {
    const previous = previousArch;
    rib.forEach((point, index) => {
      line("bridge", previous[index], point);
      if (index < 12) line("bridge", previous[index + 1], point);
    });
  }
  if (z < 115) lamps.push({ position: rib[6], warm: true });
  previousArch = rib;
}

const stars = Array.from({ length: 100 }, () => [random(), random() * 0.75, random()]);
const strokeStyles: [Layer, string, number][] = [
  ["grid", "rgba(66, 132, 167, .23)", 0.75],
  ["distant", "rgba(88, 151, 180, .27)", 0.75],
  ["windows", "rgba(117, 175, 197, .26)", 0.65],
  ["steel", "rgba(120, 177, 207, .54)", 0.8],
  ["bridge", "rgba(231, 175, 111, .55)", 0.82],
  ["gold", "rgba(255, 218, 155, .86)", 1.08],
];

export function drawCity(ctx: CanvasRenderingContext2D, width: number, height: number, progress: number) {
  const compact = width < 720;
  const cameraX = compact ? -4 + progress * 6 : -12 + progress * 10;
  const cameraY = compact ? 4.75 : 5.4;
  const cameraZ = progress * 38;
  const focal = height * (compact ? 0.55 : 0.83);
  const center = width * (compact ? 0.45 : 0.61);
  const horizon = height * (compact ? 0.72 : 0.62);
  const near = 1.35;

  function project([x, y, z]: Point) {
    const depth = z - cameraZ;
    return [center + (x - cameraX) * focal / depth, horizon - (y - cameraY) * focal / depth];
  }

  function clip(start: Point, end: Point): Point {
    const ratio = (cameraZ + near - start[2]) / (end[2] - start[2]);
    return [
      start[0] + ratio * (end[0] - start[0]),
      start[1] + ratio * (end[1] - start[1]),
      cameraZ + near,
    ];
  }

  ctx.clearRect(0, 0, width, height);

  for (const [x, y, intensity] of stars) {
    ctx.fillStyle = `rgba(219, 224, 222, ${intensity * 0.37})`;
    ctx.fillRect(x * width - progress * 14, y * height, intensity + 0.35, intensity + 0.35);
  }

  for (const [layer, color, lineWidth] of strokeStyles) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    for (const [start, end] of layers[layer]) {
      const startBehind = start[2] - cameraZ < near;
      const endBehind = end[2] - cameraZ < near;
      if (startBehind && endBehind) continue;

      const [x1, y1] = project(startBehind ? clip(start, end) : start);
      const [x2, y2] = project(endBehind ? clip(end, start) : end);
      if (Math.max(x1, x2) < 0 || Math.min(x1, x2) > width ||
          Math.max(y1, y2) < 0 || Math.min(y1, y2) > height) continue;

      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
    }
    ctx.stroke();
  }

  for (const { position } of lamps) {
    const depth = position[2] - cameraZ;
    if (depth < 4) continue;

    const [x, y] = project(position);
    if (x < -16 || x > width + 16 || y < -16 || y > height + 16) continue;
    const radius = Math.min(26, Math.max(4, 380 / depth));
    const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
    glow.addColorStop(0, "rgba(255, 231, 175, .8)");
    glow.addColorStop(0.14, "rgba(255, 205, 124, .39)");
    glow.addColorStop(1, "rgba(240, 171, 92, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
}
