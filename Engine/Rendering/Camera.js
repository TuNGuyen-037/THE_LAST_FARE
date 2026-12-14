/**
 * Pseudo-3D camera for the driver view.
 *
 * World axes follow the minimap: X = canvas x, Z = -canvas y (so "up the map"
 * is forward / +Z). `h` is height above the ground. All units are minimap pixels.
 */
export class Camera {
  constructor({ height = 22, fov = 1.75, near = 5, seatOffset = -7 } = {}) {
    this.height = height; // eye height above the road
    this.fov = fov; // horizontal field of view, radians
    this.near = near; // anything closer than this is clipped
    this.seatOffset = seatOffset; // sideways offset from taxi centre (negative = driver on the left)

    this.x = 0;
    this.z = 0;
    this.yaw = 0;
    this.sin = 0;
    this.cos = 1;

    this.width = 1;
    this.screenHeight = 1;
    this.horizon = 0;
    this.focal = 1;
  }

  setViewport(width, screenHeight, horizon) {
    this.width = width;
    this.screenHeight = screenHeight;
    this.horizon = horizon;
    this.focal = width / 2 / Math.tan(this.fov / 2);
  }

  /** Put the camera in the taxi's driver seat. taxiAngle 0 = facing up the minimap. */
  follow(taxiX, taxiY, taxiAngle) {
    this.yaw = taxiAngle;
    this.sin = Math.sin(taxiAngle);
    this.cos = Math.cos(taxiAngle);
    // Right-hand vector in (X, Z) is (cos, -sin).
    this.x = taxiX + this.cos * this.seatOffset;
    this.z = -taxiY - this.sin * this.seatOffset;
  }

  /** World -> camera space. `side` > 0 is to the right, `depth` is distance ahead. */
  toCamera(x, h, z) {
    const dx = x - this.x;
    const dz = z - this.z;
    return {
      side: dx * this.cos - dz * this.sin,
      depth: dx * this.sin + dz * this.cos,
      h,
    };
  }

  /** Camera space -> screen. Caller guarantees depth >= near. */
  toScreen(p) {
    const scale = this.focal / p.depth;
    return {
      x: this.width / 2 + p.side * scale,
      y: this.horizon + (this.height - p.h) * scale,
      scale,
      depth: p.depth,
    };
  }

  /** Project one world point; returns null when it is behind the near plane. */
  project(x, h, z) {
    const p = this.toCamera(x, h, z);
    return p.depth < this.near ? null : this.toScreen(p);
  }

  /** Project a segment between two {x, h, z} points, clipped to the near plane. */
  projectSegment(a, b) {
    let p = this.toCamera(a.x, a.h ?? 0, a.z);
    let q = this.toCamera(b.x, b.h ?? 0, b.z);
    if (p.depth < this.near && q.depth < this.near) return null;

    const cutAt = (from, to) => {
      const t = (this.near - from.depth) / (to.depth - from.depth);
      return {
        side: from.side + (to.side - from.side) * t,
        depth: this.near,
        h: from.h + (to.h - from.h) * t,
      };
    };
    if (p.depth < this.near) p = cutAt(p, q);
    else if (q.depth < this.near) q = cutAt(q, p);
    return [this.toScreen(p), this.toScreen(q)];
  }

  /** Project a flat polygon lying on the ground (points are {x, z}); clipped to the near plane. */
  projectGroundPolygon(points) {
    const clipped = this.#clipNear(points.map((p) => this.toCamera(p.x, 0, p.z)));
    return clipped.map((p) => this.toScreen(p));
  }

  // Sutherland-Hodgman clip against depth >= near.
  #clipNear(points) {
    const out = [];
    for (let i = 0; i < points.length; i += 1) {
      const current = points[i];
      const next = points[(i + 1) % points.length];
      const currentIn = current.depth >= this.near;
      const nextIn = next.depth >= this.near;

      if (currentIn) out.push(current);
      if (currentIn !== nextIn) {
        const t = (this.near - current.depth) / (next.depth - current.depth);
        out.push({
          side: current.side + (next.side - current.side) * t,
          depth: this.near,
          h: current.h + (next.h - current.h) * t,
        });
      }
    }
    return out;
  }
}
