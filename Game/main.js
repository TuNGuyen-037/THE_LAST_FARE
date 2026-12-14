import { GameLoop } from "../Engine/Core/GameLoop.js";
import { KeyboardInput } from "../Engine/Input/KeyBoardInput.js";
import { ROAD_LAYOUT } from "./World/RoadData.js";
import { TAXI_CONFIG } from "./World/TaxiConfig.js";
import { Taxi } from "./Vehicle/Taxi.js";

const canvas = document.querySelector("#game-canvas");
const context = canvas?.getContext("2d");

if (!canvas || !context) {
  throw new Error("Không tìm thấy canvas 2D để chạy game.");
}

const input = new KeyboardInput();
const taxi = new Taxi(TAXI_CONFIG, ROAD_LAYOUT.bounds, ROAD_LAYOUT.start);

function update(deltaTime) {
  taxi.update(input.getControls(), deltaTime);
}

function render() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#293528";
  context.fillRect(0, 0, canvas.width, canvas.height);

  const road = ROAD_LAYOUT.bounds;
  context.fillStyle = "#555952";
  context.fillRect(road.x, road.y, road.width, road.height);

  context.strokeStyle = "#d5c98c";
  context.lineWidth = 3;
  context.setLineDash([22, 18]);
  context.beginPath();
  context.moveTo(ROAD_LAYOUT.laneCenterX, road.y + 12);
  context.lineTo(ROAD_LAYOUT.laneCenterX, road.y + road.height - 12);
  context.stroke();
  context.setLineDash([]);

  drawMarker(ROAD_LAYOUT.start, "A", "#79c978");
  drawMarker(ROAD_LAYOUT.destination, "B", "#dfbd65");
  drawTaxi();

  context.fillStyle = "#f1f0e8";
  context.font = "16px system-ui, sans-serif";
  context.fillText("W / ↑: ga · S / ↓: phanh · A/D hoặc ←/→: rẽ", 24, 32);
  context.fillText(`Tốc độ: ${Math.round(Math.abs(taxi.speed))}`, 24, 58);
}

function drawMarker(point, label, color) {
  context.fillStyle = color;
  context.beginPath();
  context.arc(point.x, point.y, 11, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#111410";
  context.font = "bold 12px system-ui, sans-serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(label, point.x, point.y);
  context.textAlign = "start";
  context.textBaseline = "alphabetic";
}

function drawTaxi() {
  context.save();
  context.translate(taxi.x, taxi.y);
  context.rotate(taxi.angle);
  context.fillStyle = "#e3bd4f";
  context.fillRect(-taxi.width / 2, -taxi.height / 2, taxi.width, taxi.height);
  context.fillStyle = "#26323a";
  context.fillRect(-taxi.width / 2 + 4, -taxi.height / 2 + 8, taxi.width - 8, 14);
  context.restore();
}

render();
new GameLoop({ update, render }).start();
