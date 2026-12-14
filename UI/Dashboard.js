export class Dashboard {
  constructor(container) {
    if (!container) {
      throw new TypeError("Dashboard requires a container element.");
    }

    this.speedElement = container.querySelector("#speed");
    this.fuelElement = container.querySelector("#fuel");
    this.conditionElement = container.querySelector("#condition");

    if (!this.speedElement || !this.fuelElement || !this.conditionElement) {
      throw new Error("Dashboard is missing a speed, fuel, or condition element.");
    }
  }

  render(state) {
    this.speedElement.textContent = `${Math.round(state.speed)} KM/H`;
    this.fuelElement.textContent = `FUEL: ${Math.round(state.fuel)}%`;

    const condition = Math.round(state.condition);
    const label = condition >= 75 ? "GOOD" : condition >= 40 ? "DAMAGED" : "CRITICAL";
    this.conditionElement.textContent = `CONDITION: ${label} (${condition}%)`;
  }
}
