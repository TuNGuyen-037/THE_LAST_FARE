import { DriverRenderer } from "../Engine/Rendering/DriverRenderer.js";

/** DOM wrapper for the first-person canvas; the actual drawing lives in Engine/Rendering. */
export class DriverView {
    constructor(container, road) {
        if (!container) {
            throw new TypeError("DriverView requires a container element.");
        }
        if (!road?.bounds) {
            throw new TypeError("DriverView requires the road layout.");
        }

        this.container = container;
        this.road = road;
        this.renderer = new DriverRenderer();
        this.canvas = document.createElement("canvas");
        this.canvas.className = "driver-view-canvas";
        this.canvas.setAttribute("aria-hidden", "true");

        // Keep the label and overlay already present in the container.
        this.container.prepend(this.canvas);

        this.ctx = this.canvas.getContext("2d");

        this.resize();

        window.addEventListener("resize", () => {
            this.resize();
        });
    }

    resize() {
        const rect = this.container.getBoundingClientRect();
        const pixelRatio = window.devicePixelRatio || 1;

        this.canvas.width = Math.max(1, Math.round(rect.width * pixelRatio));
        this.canvas.height = Math.max(1, Math.round(rect.height * pixelRatio));

        this.canvas.style.width = `${rect.width}px`;
        this.canvas.style.height = `${rect.height}px`;

        this.ctx.setTransform(
            pixelRatio, 0,
            0, pixelRatio,
            0, 0
        );
    }

    /** state needs the taxi pose: { x, y, angle } in minimap coordinates. */
    render(state) {
        const width = this.canvas.clientWidth;
        const height = this.canvas.clientHeight;
        if (width <= 0 || height <= 0) return;

        this.renderer.render(this.ctx, width, height, state, this.road);
    }
}
