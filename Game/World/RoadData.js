/** Portrait layout for the first straight-road driving prototype. */
export const ROAD_LAYOUT = Object.freeze({
  bounds: Object.freeze({ x: 184, y: 64, width: 172, height: 832 }),
  // Right-hand traffic: spawn in the middle of the right lane, not on the centre line.
  // (172 wide road, centre line at x = 270, right lane centre = (270 + 356) / 2 = 313.)
  start: Object.freeze({ x: 313, y: 828 }),
  destination: Object.freeze({ x: 313, y: 120 }),
  laneCenterX: 270,
});
