/** Keeps a rotated taxi inside the rectangular road bounds. */
export function keepTaxiOnRoad(taxi, roadBounds) {
  const cos = Math.abs(Math.cos(taxi.angle));
  const sin = Math.abs(Math.sin(taxi.angle));
  const halfWidth = (taxi.width * cos + taxi.height * sin) / 2;
  const halfHeight = (taxi.width * sin + taxi.height * cos) / 2;
  const minX = roadBounds.x + halfWidth;
  const maxX = roadBounds.x + roadBounds.width - halfWidth;
  const minY = roadBounds.y + halfHeight;
  const maxY = roadBounds.y + roadBounds.height - halfHeight;
  let collided = false;

  if (taxi.x < minX) {
    taxi.x = minX;
    collided = true;
  } else if (taxi.x > maxX) {
    taxi.x = maxX;
    collided = true;
  }

  if (taxi.y < minY) {
    taxi.y = minY;
    collided = true;
  } else if (taxi.y > maxY) {
    taxi.y = maxY;
    collided = true;
  }

  if (collided) taxi.speed = 0;
  return collided;
}
