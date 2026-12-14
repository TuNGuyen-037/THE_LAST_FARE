/** UI-facing vehicle values derived from the taxi simulation. */
export class VehicleState {
  constructor({ fuel = 68, condition = 100, speedScale = 0.36 } = {}) {
    this.speed = 0;
    this.fuel = fuel;
    this.condition = condition;
    this.speedScale = speedScale;
  }

  syncFromTaxi(taxi, roadBounds) {
    // Taxi speed is measured in canvas pixels per second; convert it to an
    // approximate speedometer value for the prototype HUD.
    this.speed = Math.abs(taxi.speed) * this.speedScale;

    this.heading = ((taxi.angle + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (roadBounds?.width > 0) {
      const roadCenter = roadBounds.x + roadBounds.width / 2;
      this.lateral = (taxi.x - roadCenter) / (roadBounds.width / 2);
    } else {
      this.lateral = 0;
    }
  }
}
