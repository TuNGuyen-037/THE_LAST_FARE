import { Camera } from "./Camera.js";

const FAR_VIEW = 1800; // how far ahead trees/poles are drawn (minimap px)
const TREE_SPACING = 46;
const POLE_SPACING = 150;
const DASH_LENGTH = 22; // same dash pattern as the minimap
const DASH_GAP = 18;

/**
 * Draws the first-person driver view from a real camera instead of a fixed
 * road shape, so sideways position, heading and forward travel all change
 * what is on screen.
 *
 * state: { x, y, angle, speed }  taxi pose in minimap coordinates
 * road:  { bounds: {x, y, width, height}, laneCenterX }
 */
export class DriverRenderer {
  constructor() {
    this.camera = new Camera();
  }

  render(ctx, width, height, state, road) {
    const camera = this.camera;
    const horizon = height * 0.47;
    camera.setViewport(width, height, horizon);
    camera.follow(state.x, state.y, state.angle);

    const world = describeRoad(road);

    drawNightSky(ctx, width, height, horizon);
    drawDistantLandscape(ctx, width, height, horizon, camera);

    const roadPolygon = drawRoad(ctx, camera, world, height);
    drawLaneDashes(ctx, camera, world);
    drawRoadWear(ctx, camera, world);
    drawForest(ctx, camera, world);
    drawUtilityLines(ctx, camera, world, width);
    drawFog(ctx, width, height, horizon);
    drawHeadlights(ctx, width, height, horizon, roadPolygon);
    drawCockpit(ctx, width, height);
  }
}

function describeRoad(road) {
  const { bounds, laneCenterX } = road;
  return {
    left: bounds.x,
    right: bounds.x + bounds.width,
    centerX: laneCenterX ?? bounds.x + bounds.width / 2,
    // Road keeps going visually past the invisible end wall.
    zStart: -(bounds.y + bounds.height) - 300,
    zEnd: -bounds.y + FAR_VIEW,
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

// Deterministic 0..1 noise so scenery is stable from frame to frame.
function hash(a, b = 0) {
  const v = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return v - Math.floor(v);
}

function pathPolygon(ctx, points) {
  ctx.beginPath();
  points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.closePath();
}

function drawNightSky(ctx, width, height, horizon) {
  const sky = ctx.createLinearGradient(0, 0, 0, horizon * 1.4);
  sky.addColorStop(0, "#080e13");
  sky.addColorStop(0.62, "#18201f");
  sky.addColorStop(1, "#38413a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, horizon * 1.4);

  const ground = ctx.createLinearGradient(0, horizon * 0.8, 0, height);
  ground.addColorStop(0, "#303a31");
  ground.addColorStop(0.18, "#17211b");
  ground.addColorStop(1, "#080d0b");
  ctx.fillStyle = ground;
  ctx.fillRect(0, horizon * 0.8, width, height);
}

// Far hills/lights are effectively at infinity: they only pan with heading.
function drawDistantLandscape(ctx, width, height, horizon, camera) {
  const pan = -camera.yaw * camera.focal;
  const offset = ((pan % width) + width) % width;

  for (const tile of [-1, 0, 1]) {
    ctx.save();
    ctx.translate(offset + tile * width, 0);

    ctx.fillStyle = "#202a24";
    ctx.beginPath();
    ctx.moveTo(0, horizon * 1.1);
    ctx.lineTo(width * 0.1, horizon * 0.94);
    ctx.lineTo(width * 0.21, horizon * 1.02);
    ctx.lineTo(width * 0.34, horizon * 0.88);
    ctx.lineTo(width * 0.47, horizon * 1.03);
    ctx.lineTo(width * 0.52, horizon * 0.97);
    ctx.lineTo(width * 0.72, horizon * 1.04);
    ctx.lineTo(width * 0.84, horizon * 0.91);
    ctx.lineTo(width, horizon * 1.1);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    drawDistantLamp(ctx, width * 0.69, horizon * 0.78, Math.max(1, width * 0.002));
    drawDistantLamp(ctx, width * 0.33, horizon * 0.9, Math.max(1, width * 0.0015));
    ctx.restore();
  }
}

function drawDistantLamp(ctx, x, y, size) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 11);
  glow.addColorStop(0, "rgba(255, 221, 150, 0.85)");
  glow.addColorStop(0.18, "rgba(255, 205, 125, 0.22)");
  glow.addColorStop(1, "rgba(255, 205, 125, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - size * 11, y - size * 11, size * 22, size * 22);
  ctx.fillStyle = "#e3bd79";
  ctx.fillRect(x - size / 2, y - size / 2, size, size);
}

// Returns the projected asphalt polygon (used to clip the headlight beam).
function drawRoad(ctx, camera, world, height) {
  const verge = 16;

  for (const [a, b] of [
    [world.left - verge, world.left],
    [world.right, world.right + verge],
  ]) {
    const poly = camera.projectGroundPolygon([
      { x: a, z: world.zStart }, { x: b, z: world.zStart },
      { x: b, z: world.zEnd }, { x: a, z: world.zEnd },
    ]);
    if (poly.length >= 3) {
      pathPolygon(ctx, poly);
      ctx.fillStyle = "#252a22";
      ctx.fill();
    }
  }

  const asphaltPoly = camera.projectGroundPolygon([
    { x: world.left, z: world.zStart }, { x: world.right, z: world.zStart },
    { x: world.right, z: world.zEnd }, { x: world.left, z: world.zEnd },
  ]);

  if (asphaltPoly.length >= 3) {
    const asphalt = ctx.createLinearGradient(0, camera.horizon, 0, height);
    asphalt.addColorStop(0, "#343b3b");
    asphalt.addColorStop(0.45, "#303536");
    asphalt.addColorStop(1, "#282d2e");
    pathPolygon(ctx, asphaltPoly);
    ctx.fillStyle = asphalt;
    ctx.fill();
  }

  ctx.strokeStyle = "rgba(186, 184, 157, 0.35)";
  ctx.lineWidth = 2;
  for (const x of [world.left, world.right]) {
    const seg = camera.projectSegment({ x, z: world.zStart }, { x, z: world.zEnd });
    if (!seg) continue;
    ctx.beginPath();
    ctx.moveTo(seg[0].x, seg[0].y);
    ctx.lineTo(seg[1].x, seg[1].y);
    ctx.stroke();
  }

  return asphaltPoly;
}

// Dashed centre line, same pattern as the minimap, so lane position is readable.
function drawLaneDashes(ctx, camera, world) {
  const period = DASH_LENGTH + DASH_GAP;
  const firstCell = Math.floor((camera.z - 60) / period);
  const lastCell = Math.floor((camera.z + 900) / period);
  const half = 1.6;

  ctx.fillStyle = "rgba(213, 201, 140, 0.8)";
  for (let cell = firstCell; cell <= lastCell; cell += 1) {
    const z = cell * period;
    if (z < world.zStart || z + DASH_LENGTH > world.zEnd) continue;
    const poly = camera.projectGroundPolygon([
      { x: world.centerX - half, z }, { x: world.centerX + half, z },
      { x: world.centerX + half, z: z + DASH_LENGTH }, { x: world.centerX - half, z: z + DASH_LENGTH },
    ]);
    if (poly.length < 3) continue;
    pathPolygon(ctx, poly);
    ctx.fill();
  }
}

// Cracks/patches fixed in the world: they stream past as the taxi moves.
function drawRoadWear(ctx, camera, world) {
  const spacing = 14;
  const firstCell = Math.floor(camera.z / spacing);
  const lastCell = Math.floor((camera.z + 520) / spacing);

  for (let cell = firstCell; cell <= lastCell; cell += 1) {
    for (let n = 0; n < 2; n += 1) {
      const seed = cell * 2 + n;
      const x = world.left + 4 + hash(seed, 1) * (world.right - world.left - 8);
      const z = cell * spacing + hash(seed, 2) * spacing;
      const seg = camera.projectSegment({ x, z }, { x: x + 4, z: z + 1.5 });
      if (!seg) continue;

      ctx.strokeStyle = seed % 3 === 0 ? "rgba(172, 174, 160, 0.16)" : "rgba(10, 14, 15, 0.2)";
      ctx.lineWidth = Math.max(1, seg[0].scale * 0.5);
      ctx.beginPath();
      ctx.moveTo(seg[0].x, seg[0].y);
      ctx.lineTo(seg[1].x, seg[1].y);
      ctx.stroke();
    }
  }
}

function drawForest(ctx, camera, world) {
  const trees = [];
  const firstCell = Math.floor((camera.z - 200) / TREE_SPACING);
  const lastCell = Math.floor((camera.z + FAR_VIEW) / TREE_SPACING);

  for (const side of [-1, 1]) {
    for (let cell = firstCell; cell <= lastCell; cell += 1) {
      const seed = cell * 2 + (side > 0 ? 1 : 0);
      if (hash(seed, 3) < 0.18) continue; // gaps between trees

      const edge = side < 0 ? world.left : world.right;
      const x = edge + side * (24 + hash(seed, 4) * 70);
      const z = cell * TREE_SPACING + hash(seed, 5) * TREE_SPACING;
      const base = camera.project(x, 0, z);
      if (!base) continue;

      const treeHeight = (95 + hash(seed, 6) * 70) * base.scale;
      if (treeHeight < 2) continue;
      trees.push({ base, treeHeight, side, seed, trunk: Math.max(1, 3 * base.scale) });
    }
  }

  trees.sort((a, b) => b.base.depth - a.base.depth); // far to near
  for (const t of trees) {
    const alpha = clamp(1.05 - t.base.depth / FAR_VIEW, 0.15, 0.95);
    drawBareTree(ctx, t.base.x, t.base.y, t.treeHeight, t.trunk, t.side, alpha, t.seed);
  }
}

function drawBareTree(ctx, x, baseY, treeHeight, trunkWidth, side, alpha, seed) {
  const topX = x - side * treeHeight * (0.025 + (seed % 3) * 0.012);
  const topY = baseY - treeHeight;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = seed % 2 === 0 ? "#0a100e" : "#111914";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = trunkWidth;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.lineTo(topX, topY);
  ctx.stroke();

  for (let branch = 0; branch < 5; branch += 1) {
    const heightRatio = 0.28 + branch * 0.13;
    const branchY = baseY - treeHeight * heightRatio;
    const trunkRatio = 1 - heightRatio;
    const branchX = x + (topX - x) * trunkRatio;
    const spread = treeHeight * (0.11 + branch * 0.018);
    const branchSide = branch % 2 === 0 ? -1 : 1;

    ctx.lineWidth = Math.max(1, trunkWidth * (0.68 - branch * 0.06));
    ctx.beginPath();
    ctx.moveTo(branchX, branchY);
    ctx.lineTo(branchX + branchSide * spread, branchY - spread * 0.56);
    ctx.lineTo(branchX + branchSide * spread * 1.32, branchY - spread * 0.82);
    ctx.stroke();
  }
  ctx.restore();
}

function drawUtilityLines(ctx, camera, world, width) {
  const poleHeight = 130;
  const firstCell = Math.floor((camera.z - 100) / POLE_SPACING);
  const lastCell = Math.floor((camera.z + FAR_VIEW) / POLE_SPACING);

  ctx.save();
  ctx.lineCap = "round";
  for (const side of [-1, 1]) {
    const x = (side < 0 ? world.left : world.right) + side * 30;

    for (let cell = firstCell; cell <= lastCell; cell += 1) {
      const z = cell * POLE_SPACING;
      const bottom = camera.project(x, 0, z);
      const top = camera.project(x, poleHeight, z);
      if (!bottom || !top) continue;

      const fade = clamp(1.1 - bottom.depth / FAR_VIEW, 0.2, 0.9);
      ctx.strokeStyle = `rgba(8, 13, 12, ${fade})`;
      ctx.lineWidth = Math.max(1, 2.5 * bottom.scale);
      ctx.beginPath();
      ctx.moveTo(bottom.x, bottom.y);
      ctx.lineTo(top.x, top.y);
      const bar = 12 * top.scale;
      ctx.moveTo(top.x - bar, top.y + 8 * top.scale);
      ctx.lineTo(top.x + bar, top.y + 8 * top.scale);
      ctx.stroke();

      const next = camera.project(x, poleHeight, z + POLE_SPACING);
      const mid = camera.project(x, poleHeight - 9, z + POLE_SPACING / 2);
      if (next && mid) {
        const cx = 2 * mid.x - (top.x + next.x) / 2;
        const cy = 2 * mid.y - (top.y + next.y) / 2;
        ctx.lineWidth = Math.max(1, width * 0.0012);
        ctx.beginPath();
        ctx.moveTo(top.x, top.y);
        ctx.quadraticCurveTo(cx, cy, next.x, next.y);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

function drawFog(ctx, width, height, horizon) {
  const fog = ctx.createLinearGradient(0, horizon - height * 0.12, 0, horizon + height * 0.2);
  fog.addColorStop(0, "rgba(155, 165, 150, 0)");
  fog.addColorStop(0.55, "rgba(157, 166, 151, 0.16)");
  fog.addColorStop(1, "rgba(125, 137, 124, 0)");
  ctx.fillStyle = fog;
  ctx.fillRect(0, horizon - height * 0.12, width, height * 0.32);
}

// Beams point where the car points (screen centre), lighting only the asphalt.
function drawHeadlights(ctx, width, height, horizon, roadPolygon) {
  if (roadPolygon.length < 3) return;

  ctx.save();
  pathPolygon(ctx, roadPolygon);
  ctx.clip();

  const beam = ctx.createLinearGradient(0, horizon, 0, height);
  beam.addColorStop(0, "rgba(246, 224, 166, 0.03)");
  beam.addColorStop(0.42, "rgba(246, 224, 166, 0.1)");
  beam.addColorStop(1, "rgba(246, 224, 166, 0.24)");
  ctx.fillStyle = beam;
  ctx.fillRect(0, horizon, width, height - horizon);

  const hotspot = ctx.createRadialGradient(width / 2, height * 0.78, 0, width / 2, height * 0.78, width * 0.42);
  hotspot.addColorStop(0, "rgba(255, 239, 194, 0.16)");
  hotspot.addColorStop(1, "rgba(255, 239, 194, 0)");
  ctx.fillStyle = hotspot;
  ctx.fillRect(0, horizon, width, height - horizon);
  ctx.restore();
}

function drawCockpit(ctx, width, height) {
  const pillar = ctx.createLinearGradient(0, 0, width * 0.16, 0);
  pillar.addColorStop(0, "rgba(3, 5, 7, 0.98)");
  pillar.addColorStop(1, "rgba(3, 5, 7, 0.65)");

  ctx.fillStyle = pillar;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(width * 0.035, 0);
  ctx.lineTo(width * 0.16, height * 0.62);
  ctx.lineTo(width * 0.11, height * 0.72);
  ctx.lineTo(0, height * 0.58);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(width, 0);
  ctx.lineTo(width * 0.965, 0);
  ctx.lineTo(width * 0.84, height * 0.62);
  ctx.lineTo(width * 0.89, height * 0.72);
  ctx.lineTo(width, height * 0.58);
  ctx.closePath();
  ctx.fill();

  const dashboard = ctx.createLinearGradient(0, height * 0.89, 0, height);
  dashboard.addColorStop(0, "rgba(5, 8, 9, 0)");
  dashboard.addColorStop(0.18, "rgba(5, 8, 9, 0.76)");
  dashboard.addColorStop(1, "rgba(2, 4, 5, 0.98)");
  ctx.fillStyle = dashboard;
  ctx.beginPath();
  ctx.moveTo(0, height * 0.96);
  ctx.quadraticCurveTo(width * 0.22, height * 0.87, width * 0.5, height * 0.91);
  ctx.quadraticCurveTo(width * 0.78, height * 0.87, width, height * 0.95);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();
}
