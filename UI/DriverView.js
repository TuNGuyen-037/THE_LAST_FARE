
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
        if (width <= 0 || height <= 0) return;

        const ctx = this.ctx;
        const horizon = height * 0.47;
        const heading = clamp(Number(state.heading) || 0, -0.65, 0.65);
        const lateral = clamp(Number(state.lateral) || 0, -1, 1);
        const roadCenter = width * (0.5 - heading * 0.17 - lateral * 0.07);
        this.roadMarkOffset = (this.roadMarkOffset + speed * 0.012) % 1;

        drawNightSky(ctx, width, height, horizon);
        drawDistantLandscape(ctx, width, height, horizon, roadCenter);
        drawForest(ctx, width, height, horizon, roadCenter);
        drawUtilityLines(ctx, width, height, horizon, roadCenter);
        drawNarrowRoad(ctx, width, height, horizon, roadCenter, this.roadMarkOffset);
        drawFog(ctx, width, height, horizon);
        drawHeadlights(ctx, width, height, horizon, roadCenter);
        drawCockpit(ctx, width, height);
    }
}

function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}

function drawNightSky(ctx, width, height, horizon) {
    const sky = ctx.createLinearGradient(0, 0, 0, horizon * 1.4);
    sky.addColorStop(0, "#080e13");
    sky.addColorStop(0.62, "#18201f");
    sky.addColorStop(1, "#38413a");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, horizon * 1.4);

    const ground = ctx.createLinearGradient(0, horizon * 0.8, 0, height);
    ground.addColorStop(0, "#303a31");
    ground.addColorStop(0.18, "#17211b");
    ground.addColorStop(1, "#080d0b");
    ctx.fillStyle = ground;
    ctx.fillRect(0, horizon * 0.8, width, height * 0.3);
}

function drawDistantLandscape(ctx, width, height, horizon, roadCenter) {
    ctx.fillStyle = "#202a24";
    ctx.beginPath();
    ctx.moveTo(0, horizon * 1.1);
    ctx.lineTo(width * 0.1, horizon * 0.94);
    ctx.lineTo(width * 0.21, horizon * 1.02);
    ctx.lineTo(width * 0.34, horizon * 0.88);
    ctx.lineTo(roadCenter - width * 0.025, horizon * 1.03);
    ctx.lineTo(roadCenter + width * 0.02, horizon * 0.97);
    ctx.lineTo(width * 0.72, horizon * 1.04);
    ctx.lineTo(width * 0.84, horizon * 0.91);
    ctx.lineTo(width, horizon * 1.08);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // A few dim windows/lights add scale without turning the road into a town.
    drawDistantLamp(ctx, width * 0.69, horizon * 0.78, Math.max(1, width * 0.002));
    drawDistantLamp(ctx, width * 0.33, horizon * 0.9, Math.max(1, width * 0.0015));
}

function drawDistantLamp(ctx, x, y, size) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, size * 11);
    glow.addColorStop(0, "rgba(255, 221, 150, 0.85)");
    glow.addColorStop(0.18, "rgba(255, 205, 125, 0.22)");
    glow.addColorStop(1, "rgba(255, 205, 125, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(x - size * 11, y - size * 11, size * 22, size * 22);
    ctx.fillStyle = "#e3bd79";
    ctx.fillRect(x - size / 2, y - size / 2, size, size);
}

function drawForest(ctx, width, height, horizon, roadCenter) {
    const depths = [0.06, 0.12, 0.2, 0.29, 0.4, 0.52, 0.64, 0.76, 0.88, 0.97];

    for (const side of [-1, 1]) {
        for (let index = 0; index < depths.length; index += 1) {
            const depth = depths[index];
            const perspective = depth * depth;
            const baseY = horizon + depth * (height - horizon) * 0.98;
            const roadHalfAtDepth = width * (0.008 + perspective * 0.31);
            const treeGap = width * (0.018 + perspective * 0.11);
            const stagger = ((index % 3) - 1) * width * 0.012;
            const x = roadCenter + side * (roadHalfAtDepth + treeGap) + stagger;
            const treeHeight = height * (0.035 + perspective * 0.51);
            const trunkWidth = Math.max(1, width * (0.001 + perspective * 0.012));
            const alpha = 0.18 + depth * 0.54;

            drawBareTree(ctx, x, baseY, treeHeight, trunkWidth, side, alpha, index);
        }
    }
}

function drawBareTree(ctx, x, baseY, treeHeight, trunkWidth, side, alpha, seed) {
    const topX = x - side * treeHeight * (0.025 + (seed % 3) * 0.012);
    const topY = baseY - treeHeight;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = seed % 2 === 0 ? "#0a100e" : "#111914";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = trunkWidth;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(topX, topY);
    ctx.stroke();

    for (let branch = 0; branch < 5; branch += 1) {
        const heightRatio = 0.28 + branch * 0.13;
        const branchY = baseY - treeHeight * heightRatio;
        const trunkRatio = 1 - heightRatio;
        const branchX = x + (topX - x) * trunkRatio;
        const spread = treeHeight * (0.11 + branch * 0.018);
        const branchSide = branch % 2 === 0 ? -1 : 1;

        ctx.lineWidth = Math.max(1, trunkWidth * (0.68 - branch * 0.06));
        ctx.beginPath();
        ctx.moveTo(branchX, branchY);
        ctx.lineTo(branchX + branchSide * spread, branchY - spread * 0.56);
        ctx.lineTo(branchX + branchSide * spread * 1.32, branchY - spread * 0.82);
        ctx.stroke();
    }

    ctx.restore();
}

function drawUtilityLines(ctx, width, height, horizon, roadCenter) {
    ctx.save();
    ctx.strokeStyle = "rgba(8, 13, 12, 0.58)";
    ctx.lineWidth = Math.max(1, width * 0.0015);

    for (const side of [-1, 1]) {
        const farX = roadCenter + side * width * 0.09;
        const nearX = roadCenter + side * width * 0.47;
        const poleTop = horizon * 0.47;
        const poleBottom = horizon * 1.45;

        ctx.beginPath();
        ctx.moveTo(farX, poleTop);
        ctx.lineTo(farX, poleBottom);
        ctx.lineTo(farX - side * width * 0.018, poleTop + height * 0.012);
        ctx.moveTo(nearX, horizon * 0.6);
        ctx.lineTo(nearX, horizon * 1.8);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(farX - side * width * 0.018, poleTop + height * 0.012);
        ctx.quadraticCurveTo(width * 0.5, horizon * 0.68, nearX - side * width * 0.025, horizon * 1.04);
        ctx.stroke();
    }

    ctx.restore();
}

function drawNarrowRoad(ctx, width, height, horizon, roadCenter, motion) {
    const topY = horizon + height * 0.025;
    const bottomY = height * 1.04;
    const topHalf = width * 0.012;
    const bottomHalf = width * 0.34;
    const shoulderWidth = width * 0.035;

    // Rough dirt verge outside the road edge.
    ctx.fillStyle = "#252a22";
    ctx.beginPath();
    ctx.moveTo(roadCenter - topHalf - width * 0.004, topY);
    ctx.lineTo(roadCenter - bottomHalf - shoulderWidth, bottomY);
    ctx.lineTo(roadCenter - bottomHalf, bottomY);
    ctx.lineTo(roadCenter - topHalf, topY);
    ctx.closePath();
    ctx.moveTo(roadCenter + topHalf + width * 0.004, topY);
    ctx.lineTo(roadCenter + bottomHalf + shoulderWidth, bottomY);
    ctx.lineTo(roadCenter + bottomHalf, bottomY);
    ctx.lineTo(roadCenter + topHalf, topY);
    ctx.closePath();
    ctx.fill();

    const asphalt = ctx.createLinearGradient(0, topY, 0, height);
    asphalt.addColorStop(0, "#343b3b");
    asphalt.addColorStop(0.45, "#303536");
    asphalt.addColorStop(1, "#282d2e");

    ctx.beginPath();
    ctx.moveTo(roadCenter - topHalf, topY);
    ctx.lineTo(roadCenter + topHalf, topY);
    ctx.lineTo(roadCenter + bottomHalf, bottomY);
    ctx.lineTo(roadCenter - bottomHalf, bottomY);
    ctx.closePath();
    ctx.fillStyle = asphalt;
    ctx.fill();

    // Narrow, worn road edges; intentionally no center stripe or second lane.
    ctx.strokeStyle = "rgba(186, 184, 157, 0.2)";
    ctx.lineWidth = Math.max(1, width * 0.0016);
    ctx.beginPath();
    ctx.moveTo(roadCenter - topHalf, topY);
    ctx.lineTo(roadCenter - bottomHalf, height);
    ctx.moveTo(roadCenter + topHalf, topY);
    ctx.lineTo(roadCenter + bottomHalf, height);
    ctx.stroke();

    drawRoadWear(ctx, width, height, topY, roadCenter, topHalf, bottomHalf, motion);
}

function drawRoadWear(ctx, width, height, topY, roadCenter, topHalf, bottomHalf, motion) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(roadCenter - topHalf, topY);
    ctx.lineTo(roadCenter + topHalf, topY);
    ctx.lineTo(roadCenter + bottomHalf, height);
    ctx.lineTo(roadCenter - bottomHalf, height);
    ctx.closePath();
    ctx.clip();

    for (let index = 0; index < 24; index += 1) {
        const depth = ((index * 0.618 + motion) % 1 + 1) % 1;
        const y = topY + depth * (height - topY);
        const halfWidth = topHalf + depth * (bottomHalf - topHalf);
        const jitter = Math.sin(index * 17.31) * 0.72;
        const x = roadCenter + jitter * halfWidth;
        const markLength = width * (0.0015 + depth * 0.009);

        ctx.strokeStyle = index % 3 === 0
            ? "rgba(172, 174, 160, 0.12)"
            : "rgba(10, 14, 15, 0.12)";
        ctx.lineWidth = Math.max(1, depth * 2.2);
        ctx.beginPath();
        ctx.moveTo(x - markLength, y);
        ctx.lineTo(x + markLength * 0.65, y - markLength * 0.28);
        ctx.stroke();
    }

    ctx.restore();
}

function drawFog(ctx, width, height, horizon) {
    const fog = ctx.createLinearGradient(0, horizon - height * 0.12, 0, horizon + height * 0.2);
    fog.addColorStop(0, "rgba(155, 165, 150, 0)");
    fog.addColorStop(0.55, "rgba(157, 166, 151, 0.16)");
    fog.addColorStop(1, "rgba(125, 137, 124, 0)");
    ctx.fillStyle = fog;
    ctx.fillRect(0, horizon - height * 0.12, width, height * 0.32);
}

function drawHeadlights(ctx, width, height, horizon, roadCenter) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(roadCenter - width * 0.012, horizon + height * 0.025);
    ctx.lineTo(roadCenter + width * 0.012, horizon + height * 0.025);
    ctx.lineTo(roadCenter + width * 0.34, height);
    ctx.lineTo(roadCenter - width * 0.34, height);
    ctx.closePath();
    ctx.clip();

    const beam = ctx.createLinearGradient(0, horizon, 0, height);
    beam.addColorStop(0, "rgba(246, 224, 166, 0.03)");
    beam.addColorStop(0.42, "rgba(246, 224, 166, 0.1)");
    beam.addColorStop(1, "rgba(246, 224, 166, 0.24)");
    ctx.fillStyle = beam;
    ctx.fillRect(0, horizon, width, height - horizon);

    const hotspot = ctx.createRadialGradient(
        roadCenter, height * 0.78, 0,
        roadCenter, height * 0.78, width * 0.42
    );
    hotspot.addColorStop(0, "rgba(255, 239, 194, 0.16)");
    hotspot.addColorStop(1, "rgba(255, 239, 194, 0)");
    ctx.fillStyle = hotspot;
    ctx.fillRect(0, horizon, width, height - horizon);
    ctx.restore();
}

function drawCockpit(ctx, width, height) {
    const pillar = ctx.createLinearGradient(0, 0, width * 0.16, 0);
    pillar.addColorStop(0, "rgba(3, 5, 7, 0.98)");
    pillar.addColorStop(1, "rgba(3, 5, 7, 0.65)");

    ctx.fillStyle = pillar;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(width * 0.035, 0);
    ctx.lineTo(width * 0.16, height * 0.62);
    ctx.lineTo(width * 0.11, height * 0.72);
    ctx.lineTo(0, height * 0.58);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(width, 0);
    ctx.lineTo(width * 0.965, 0);
    ctx.lineTo(width * 0.84, height * 0.62);
    ctx.lineTo(width * 0.89, height * 0.72);
    ctx.lineTo(width, height * 0.58);
    ctx.closePath();
    ctx.fill();

    const dashboard = ctx.createLinearGradient(0, height * 0.89, 0, height);
    dashboard.addColorStop(0, "rgba(5, 8, 9, 0)");
    dashboard.addColorStop(0.18, "rgba(5, 8, 9, 0.76)");
    dashboard.addColorStop(1, "rgba(2, 4, 5, 0.98)");
    ctx.fillStyle = dashboard;
    ctx.beginPath();
    ctx.moveTo(0, height * 0.96);
    ctx.quadraticCurveTo(width * 0.22, height * 0.87, width * 0.5, height * 0.91);
    ctx.quadraticCurveTo(width * 0.78, height * 0.87, width, height * 0.95);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();
}
