import { useEffect, useRef } from "react";

const GRID = 8;
const DOT = GRID * 0.42;
const SETTLED_MS = 4000;
const SPARKLES = 46;
const COLOR_REFRESH_MS = 400;
const START_KEY = "__bfHeroStart";
const FLY_DELAY_MS = 450;
const FLY_MS = 600;

export const HERO_START_SCRIPT = `window.${START_KEY}=performance.now()`;

type Point = { x: number; y: number };
type Flyer = { angle: number; from: Point; delay: number };
type Free = Point & { size: number; alpha: number; trail: Point };

type Layout = {
  flyers: Flyer[];
  cols: number;
  rows: number;
  globe: Point & { r: number };
  ring: Point & { r: number };
  orbits: number[];
  reach: number;
  sparkles: { col: number; row: number; seed: number }[];
};

const clamp01 = (value: number) => Math.min(Math.max(value, 0), 1);
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeIn = (t: number) => t ** 3;
const progress = (time: number, from: number, to: number) => clamp01((time - from) / (to - from));
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

function hash(x: number, y: number, z: number) {
  const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

function noise(x: number, y: number, z: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const zi = Math.floor(z);
  const u = (x - xi) * (x - xi) * (3 - 2 * (x - xi));
  const v = (y - yi) * (y - yi) * (3 - 2 * (y - yi));
  const w = (z - zi) * (z - zi) * (3 - 2 * (z - zi));
  const corner = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz);
  const x00 = lerp(corner(0, 0, 0), corner(1, 0, 0), u);
  const x10 = lerp(corner(0, 1, 0), corner(1, 1, 0), u);
  const x01 = lerp(corner(0, 0, 1), corner(1, 0, 1), u);
  const x11 = lerp(corner(0, 1, 1), corner(1, 1, 1), u);
  return lerp(lerp(x00, x10, v), lerp(x01, x11, v), w);
}

const SPLIT_QUERY = "(min-width: 1280px)";

function buildLayout(width: number, height: number, split: boolean): Layout {
  const globeR = split
    ? Math.min(width * 0.12, height * 0.24)
    : Math.min(width * 0.13, height * 0.19);
  const globe = split
    ? { x: width * 0.74, y: height * 0.5, r: globeR }
    : { x: width / 2, y: height * 0.6, r: globeR };
  const ringR = split
    ? Math.min(height * 0.4, width * 0.22)
    : Math.min(height * 0.36, width * 0.32);
  const sparkles = Array.from({ length: SPARKLES }, (_, index) => ({
    col: Math.floor(hash(index, 1, 3) * (width / GRID)),
    row: Math.floor((0.15 + hash(index, 2, 5) * 0.7) * (height / GRID)),
    seed: hash(index, 4, 9),
  }));
  const ringCenter = split ? globe : { x: width / 2, y: height * 0.45 };
  const reach = Math.hypot(width, height) * 0.55;
  const flyerCount = Math.max(48, Math.ceil((Math.PI * 2 * ringR) / (GRID * 0.9)));
  const flyers = Array.from({ length: flyerCount }, (_, index) => {
    const angle = (index / flyerCount) * Math.PI * 2;
    const heading = angle + (hash(index, 7, 1) - 0.5) * 0.9;
    const distance = ringR + reach * (0.7 + 0.6 * hash(index, 8, 2));
    return {
      angle,
      from: {
        x: ringCenter.x + Math.cos(heading) * distance,
        y: ringCenter.y + Math.sin(heading) * distance,
      },
      delay: hash(index, 9, 3) * FLY_DELAY_MS,
    };
  });
  return {
    flyers,
    cols: Math.ceil(width / GRID) + 1,
    rows: Math.ceil(height / GRID) + 1,
    globe,
    ring: split
      ? { x: globe.x, y: globe.y, r: ringR }
      : { x: width / 2, y: height * 0.45, r: ringR },
    orbits: [globeR * 1.6, globeR * 2.25],
    reach: Math.hypot(width, height) * 0.55,
    sparkles,
  };
}

class Field {
  values: Float32Array;

  constructor(
    readonly cols: number,
    readonly rows: number,
  ) {
    this.values = new Float32Array(cols * rows);
  }

  put(col: number, row: number, value: number) {
    if (col < 0 || row < 0 || col >= this.cols || row >= this.rows || value <= 0) return;
    const index = row * this.cols + col;
    if (value > (this.values[index] ?? 0)) this.values[index] = value;
  }

  box(
    center: Point,
    radius: number,
    visit: (col: number, row: number, dx: number, dy: number) => void,
  ) {
    const fromCol = Math.max(0, Math.floor((center.x - radius) / GRID));
    const toCol = Math.min(this.cols - 1, Math.ceil((center.x + radius) / GRID));
    const fromRow = Math.max(0, Math.floor((center.y - radius) / GRID));
    const toRow = Math.min(this.rows - 1, Math.ceil((center.y + radius) / GRID));
    for (let row = fromRow; row <= toRow; row++) {
      for (let col = fromCol; col <= toCol; col++) {
        visit(col, row, col * GRID - center.x, row * GRID - center.y);
      }
    }
  }
}

function drawRing(
  field: Field,
  center: Point,
  radius: number,
  strength: number,
  dashed: number,
  time = 0,
) {
  const steps = Math.max(24, Math.ceil((Math.PI * 2 * radius) / (GRID * 0.5)));
  for (let step = 0; step < steps; step++) {
    const angle = (step / steps) * Math.PI * 2;
    const col = Math.round((center.x + Math.cos(angle) * radius) / GRID);
    const row = Math.round((center.y + Math.sin(angle) * radius) / GRID);
    const sides = 0.3 + 0.7 * Math.abs(Math.cos(angle)) ** 1.2;
    const dash = dashed
      ? lerp(1, smoothstep(0.42, 0.6, noise(angle * 5 + radius, time * 0.00025, 3)), dashed)
      : 1;
    field.put(col, row, strength * sides * dash * (0.65 + 0.35 * hash(col, row, 1)));
  }
}

function drawCloud(field: Field, center: Point, radius: number, strength: number, time: number) {
  const frame = Math.floor(time / 55);
  field.box(center, radius * 1.3, (col, row, dx, dy) => {
    const distance = Math.hypot(dx, dy);
    const angle = Math.atan2(dy, dx);
    const edge =
      radius * (0.75 + 0.4 * noise(Math.cos(angle) * 2 + 9, Math.sin(angle) * 2, time * 0.003));
    if (distance > edge) return;
    const falloff = 1 - (distance / edge) ** 4;
    field.put(col, row, strength * falloff * (0.35 + 0.65 * hash(col, row, frame)));
  });
}

function drawBurst(field: Field, center: Point, radius: number, strength: number) {
  const thickness = radius * 0.55;
  field.box(center, radius + thickness * 0.3, (col, row, dx, dy) => {
    const distance = Math.hypot(dx, dy);
    const offset = distance - radius;
    if (offset > thickness * 0.3 || offset < -thickness) return;
    const angle = Math.atan2(dy, dx);
    const rays = smoothstep(0.5, 0.72, noise(Math.cos(angle) * 4 + 3, Math.sin(angle) * 4, 1.7));
    const shell = offset > 0 ? 1 - offset / (thickness * 0.3) : 1 + offset / thickness;
    field.put(col, row, strength * rays * shell * (0.5 + 0.5 * hash(col, row, 2)));
  });
}

function drawGlobe(field: Field, globe: Layout["globe"], strength: number, time: number) {
  const spin = 0.6 + time * 0.00011;
  const cosSpin = Math.cos(spin);
  const sinSpin = Math.sin(spin);
  const tilt = 0.38;
  field.box(globe, globe.r, (col, row, dx, dy) => {
    const nx = dx / globe.r;
    const ny = dy / globe.r;
    const q = nx * nx + ny * ny;
    if (q > 1) return;
    const nz = Math.sqrt(1 - q);
    const px = nx * cosSpin + nz * sinSpin;
    const pz = -nx * sinSpin + nz * cosSpin;
    const py = ny * Math.cos(tilt) - pz * Math.sin(tilt);
    const pw = ny * Math.sin(tilt) + pz * Math.cos(tilt);
    const land =
      noise(px * 3 + 5, py * 3, pw * 3) * 0.65 + noise(px * 7.5 + 1, py * 7.5, pw * 7.5) * 0.35;
    const mask = smoothstep(0.52, 0.58, land) * 0.85;
    const light = 0.3 + 0.7 * nz;
    const rim = smoothstep(0.82, 1, Math.sqrt(q)) * 0.22 * (0.5 + 0.5 * hash(col, row, 4));
    const twinkle = 0.82 + 0.18 * Math.sin(time * 0.004 + hash(col, row, 6) * 6.3);
    field.put(col, row, strength * (mask * light * twinkle + rim));
  });
}

function drawSparkles(field: Field, layout: Layout, strength: number, time: number) {
  for (const sparkle of layout.sparkles) {
    const pulse = Math.max(0, Math.sin(time * 0.0012 + sparkle.seed * 40)) ** 6;
    field.put(sparkle.col, sparkle.row, strength * pulse);
  }
}

function flyIn(field: Field, layout: Layout, time: number, free: Free[]) {
  const { ring } = layout;
  for (const flyer of layout.flyers) {
    const target = {
      x: ring.x + Math.cos(flyer.angle) * ring.r,
      y: ring.y + Math.sin(flyer.angle) * ring.r,
    };
    const travel = progress(time, flyer.delay, flyer.delay + FLY_MS);
    if (travel <= 0) continue;
    if (travel >= 1) {
      const col = Math.round(target.x / GRID);
      const row = Math.round(target.y / GRID);
      field.put(
        col,
        row,
        (0.3 + 0.7 * Math.abs(Math.cos(flyer.angle)) ** 1.2) * (0.65 + 0.35 * hash(col, row, 1)),
      );
      continue;
    }
    const eased = easeOut(travel);
    const behind = easeOut(Math.max(0, travel - 0.12));
    free.push({
      x: lerp(flyer.from.x, target.x, eased),
      y: lerp(flyer.from.y, target.y, eased),
      trail: { x: lerp(flyer.from.x, target.x, behind), y: lerp(flyer.from.y, target.y, behind) },
      size: DOT * (0.45 + 0.55 * eased),
      alpha: 0.35 + 0.65 * eased,
    });
  }
}

function paintField(field: Field, layout: Layout, time: number, free: Free[]) {
  const { globe, ring, orbits } = layout;

  if (time < 1060) flyIn(field, layout, time, free);

  const collapse = easeIn(progress(time, 1050, 1280));
  if (time >= 1050 && time < 1300) {
    const center = { x: lerp(ring.x, globe.x, collapse), y: lerp(ring.y, globe.y, collapse) };
    drawRing(field, center, lerp(ring.r, 30, collapse), 1, 0);
  }

  if (time > 1260 && time < 1800) {
    const grow = easeOut(progress(time, 1260, 1480));
    drawCloud(field, globe, lerp(30, globe.r * 1.35, grow), 1 - progress(time, 1520, 1800), time);
  }

  if (time > 1440 && time < 2170) {
    const blast = easeOut(progress(time, 1440, 2170));
    drawBurst(
      field,
      globe,
      lerp(globe.r * 1.1, layout.reach, blast),
      1 - easeIn(progress(time, 1440, 2170)),
    );
  }

  const settle = easeOut(progress(time, 1550, 2270));
  if (settle <= 0) return;
  drawGlobe(field, globe, settle, time);
  const orbitStrength = settle * 0.62;
  orbits.forEach((radius) => drawRing(field, globe, radius, orbitStrength, 1, time));
  const moonAngle = -0.35 + Math.sin(time * 0.00025) * 0.3;
  const moon = {
    x: globe.x + Math.cos(moonAngle) * (orbits[0] ?? 0),
    y: globe.y + Math.sin(moonAngle) * (orbits[0] ?? 0),
  };
  drawRing(field, moon, 15, settle * 0.75, 0);
  drawSparkles(field, layout, settle, time);
}

function takeStart() {
  const start = Reflect.get(window, START_KEY);
  Reflect.deleteProperty(window, START_KEY);
  return typeof start === "number" ? start : performance.now();
}

export default function HeroField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let still = motionQuery.matches;

    let layout = buildLayout(1, 1, false);
    let field = new Field(1, 1);
    let frame = 0;
    let visible = true;
    let color = "";
    let colorReadAt = -Infinity;
    const start = takeStart();
    const free: Free[] = [];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      layout = buildLayout(width, height, window.matchMedia(SPLIT_QUERY).matches);
      field = new Field(layout.cols, layout.rows);
    };

    const draw = (now: number) => {
      const time = still ? SETTLED_MS : now - start;
      field.values.fill(0);
      free.length = 0;
      paintField(field, layout, time, free);
      context.clearRect(0, 0, canvas.width, canvas.height);
      if (now - colorReadAt > COLOR_REFRESH_MS) {
        color = getComputedStyle(canvas).getPropertyValue("--hero-dot").trim() || "#fff";
        colorReadAt = now;
      }
      context.fillStyle = color;
      for (let index = 0; index < field.values.length; index++) {
        const value = Math.min(field.values[index] ?? 0, 1);
        if (value < 0.06) continue;
        context.globalAlpha = Math.min(0.3 + value, 1);
        context.beginPath();
        context.arc(
          (index % field.cols) * GRID,
          Math.floor(index / field.cols) * GRID,
          DOT * value ** 0.75,
          0,
          Math.PI * 2,
        );
        context.fill();
      }
      context.strokeStyle = color;
      context.lineCap = "round";
      for (const dot of free) {
        context.globalAlpha = dot.alpha * 0.35;
        context.lineWidth = dot.size;
        context.beginPath();
        context.moveTo(dot.trail.x, dot.trail.y);
        context.lineTo(dot.x, dot.y);
        context.stroke();
        context.globalAlpha = dot.alpha;
        context.beginPath();
        context.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };

    const loop = (now: number) => {
      draw(now);
      if (visible && !still) frame = requestAnimationFrame(loop);
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (still) draw(performance.now());
    });
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      colorReadAt = -Infinity;
      if (still) draw(performance.now());
    });
    themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });

    const onMotionChange = () => {
      still = motionQuery.matches;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(loop);
    };
    motionQuery.addEventListener("change", onMotionChange);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(loop);
    });
    intersectionObserver.observe(canvas);

    resize();
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      intersectionObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 size-full" />;
}
