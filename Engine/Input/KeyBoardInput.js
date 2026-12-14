export class KeyboardInput {
    constructor() {
        this.keys = new Set();

        window.addEventListener("keydown", (e) => {
            this.keys.add(e.key.toLowerCase());
        });

        window.addEventListener("keyup", (e) => {
            this.keys.delete(e.key.toLowerCase());
        });
    }

    getControls() {
        const up = this.keys.has("w") ||
                   this.keys.has("arrowup");

        const down = this.keys.has("s") ||
                     this.keys.has("arrowdown");

        const left = this.keys.has("a") ||
                     this.keys.has("arrowleft");

        const right = this.keys.has("d") ||
                      this.keys.has("arrowright");

        return {
            throttle: up ? 1 : 0,
            brake: down ? 1 : 0,
            steering: (right ? 1 : 0) - (left ? 1 : 0)
        };
    }
}