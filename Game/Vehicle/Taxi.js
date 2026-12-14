import { keepTaxiOnRoad } from "../World/RoadCollision.js";

export class Taxi {
  constructor(config, roadBounds, start) {
    this.width = config.width;
    this.height = config.height;
    this.config = config;
    this.roadBounds = roadBounds;
    this.x = start.x;
    this.y = start.y;
    this.angle = config.startAngle;
    this.speed = 0;
  }

  update(controls, deltaTime) {
    const { acceleration, braking, drag, maxSpeed, steeringRate } = this.config;

    if (controls.throttle) {
      this.speed += acceleration * controls.throttle * deltaTime;
    }
    if (controls.brake) {
      this.speed -= braking * controls.brake * deltaTime;
    }

    this.speed = Math.max(-maxSpeed * 0.35, Math.min(maxSpeed, this.speed));
    if (!controls.throttle && !controls.brake) {
      const dragAmount = drag * deltaTime;
      this.speed = Math.sign(this.speed) * Math.max(0, Math.abs(this.speed) - dragAmount);
    }

    if (Math.abs(this.speed) > 1) {
      this.angle += controls.steering * steeringRate * deltaTime * Math.sign(this.speed);
    }

    this.x += Math.sin(this.angle) * this.speed * deltaTime;
    this.y -= Math.cos(this.angle) * this.speed * deltaTime;
    keepTaxiOnRoad(this, this.roadBounds);
  }
}
