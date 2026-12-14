
/**
 * Runs the game's update and render callbacks once per animation frame.
 * Delta time is measured in seconds and capped to avoid a large simulation
 * jump after the tab has been inactive.
 */
export class GameLoop {
  constructor({ update, render, maxDeltaTime = 0.1 } = {}) {
    if (typeof update !== "function") {
      throw new TypeError("GameLoop requires an update callback.");
    }

    if (typeof render !== "function") {
      throw new TypeError("GameLoop requires a render callback.");
    }

    if (!Number.isFinite(maxDeltaTime) || maxDeltaTime <= 0) {
      throw new RangeError("maxDeltaTime must be a positive finite number.");
    }

    this.update = update;
    this.render = render;
    this.maxDeltaTime = maxDeltaTime;

    this.isRunning = false;
    this.animationFrameId = null;
    this.previousTimestamp = null;

    this.frame = this.frame.bind(this);
  }

  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    this.previousTimestamp = null;
    this.animationFrameId = requestAnimationFrame(this.frame);
  }

  stop() {
    if (!this.isRunning) return;

    this.isRunning = false;

    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }

    this.previousTimestamp = null;
  }

  frame(timestamp) {
    if (!this.isRunning) return;

    // This frame has fired; clear its id before callbacks run so stop/start
    // called by a callback cannot accidentally schedule two loops.
    this.animationFrameId = null;

    const deltaTime =
      this.previousTimestamp === null
        ? 0
        : Math.min((timestamp - this.previousTimestamp) / 1000, this.maxDeltaTime);

    this.previousTimestamp = timestamp;

    this.update(deltaTime);
    this.render(deltaTime);

    if (this.isRunning && this.animationFrameId === null) {
      this.animationFrameId = requestAnimationFrame(this.frame);
    }
  }
}
