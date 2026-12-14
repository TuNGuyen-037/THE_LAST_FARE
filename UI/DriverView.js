
export class DriverView {
    constructor(container) {
        if (!container) {
            throw new TypeError("DriverView requires a container element.");
        }

        this.container = container;
        this.canvas = document.createElement("canvas");
        this.canvas.className = "driver-view-canvas";
        this.canvas.setAttribute("aria-hidden", "true");

        // Keep the label and overlay already present in the container.
        this.container.prepend(this.canvas);

        this.ctx = this.canvas.getContext("2d");
        this.roadMarkOffset = 0;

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

    render(state = {}) {
        const width = this.canvas.clientWidth;
        const height = this.canvas.clientHeight;
        const speed = Number.isFinite(state.speed) ? Math.max(0, state.speed) : 0;

        const ctx = this.ctx;
        this.roadMarkOffset = (this.roadMarkOffset + speed * 0.008) % 45;

        // Night sky
        ctx.fillStyle = "#101923";
        ctx.fillRect(0, 0, width, height);

        // Horizon
        const horizon = height * 0.43;

        // Dark landscape
        ctx.fillStyle = "#17231d";
        ctx.fillRect(
            0, horizon,
            width, height - horizon
        );

        // Road
        ctx.beginPath();
        ctx.moveTo(width * 0.43, horizon);
        ctx.lineTo(width * 0.57, horizon);
        ctx.lineTo(width * 0.95, height);
        ctx.lineTo(width * 0.05, height);
        ctx.closePath();

        ctx.fillStyle = "#34383a";
        ctx.fill();

        // Road center line
        ctx.strokeStyle = "#c4bfa6";
        ctx.lineWidth = 3;

        ctx.setLineDash([20, 25]);
        ctx.lineDashOffset = this.roadMarkOffset;
        ctx.beginPath();
        ctx.moveTo(width / 2, horizon);
        ctx.lineTo(width / 2, height);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.lineDashOffset = 0;

        // Headlight illumination
        const light = ctx.createRadialGradient(
            width / 2, height * 0.8, 10,
            width / 2, height * 0.8, width * 0.55
        );

        light.addColorStop(0, "rgba(255,235,170,0.18)");
        light.addColorStop(1, "rgba(255,235,170,0)");

        ctx.fillStyle = light;
        ctx.fillRect(0, horizon, width, height - horizon);

    }
}
