let levelsData;
let currentLevel = 0;

const UI_HEIGHT = 100;
const TILE_SIZE = 20;
const MIN_CANVAS_WIDTH = 300;

let baseColor;
let oddColor;
let oddTile;

let gameState = "playing";
// "playing", "win", "fail"

function preload() {
  levelsData = loadJSON("levels.json");
}

// --------------------
// Setup
// --------------------
function setup() {
  loadLevel(currentLevel);
}

// --------------------
// Load level
// --------------------
function loadLevel(index) {
  let level = levelsData.levels[index];

  createCanvas(
    max(level.cols * TILE_SIZE, MIN_CANVAS_WIDTH),
    level.rows * TILE_SIZE + UI_HEIGHT,
  );

  // Base color (same for all tiles)
  baseColor = color(120, 170, 220);

  // Slightly different color
  oddColor = color(120 + level.difference, 170, 220);

  // Random odd tile
  oddTile = {
    r: floor(random(level.rows)),
    c: floor(random(level.cols)),
  };

  gameState = "playing";
  noStroke();
}

// --------------------
// Draw
// --------------------
function draw() {
  background(220);
  drawUI();

  let level = levelsData.levels[currentLevel];

  for (let r = 0; r < level.rows; r++) {
    for (let c = 0; c < level.cols; c++) {
      let isOdd = r === oddTile.r && c === oddTile.c;

      fill(isOdd ? oddColor : baseColor);

      rect(c * TILE_SIZE, r * TILE_SIZE + UI_HEIGHT, TILE_SIZE, TILE_SIZE);
    }
  }

  // Overlay messages
  if (gameState === "fail") {
    drawCenterMessage("Wrong tile!\nPress SPACE to try again");
  }

  if (gameState === "win") {
    drawCenterMessage("You Win!\nPress SPACE to restart");
  }
}

// --------------------
// UI
// --------------------
function drawUI() {
  fill(220);
  rect(0, 0, width, UI_HEIGHT);

  fill(0);
  textAlign(LEFT, TOP);

  textSize(20);
  text("Level " + (currentLevel + 1), 10, 10);

  textSize(14);
  text("Find the tile with the slightly different color.", 10, 45);
  text("Click it to advance to the next level.", 10, 65);
}

// --------------------
// Center message overlay
// --------------------
function drawCenterMessage(msg) {
  fill(0, 150);
  rect(0, UI_HEIGHT, width, height - UI_HEIGHT);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(26);
  text(msg, width / 2, height / 2);
}

// --------------------
// Interaction
// --------------------
function mousePressed() {
  if (gameState !== "playing") return;

  let level = levelsData.levels[currentLevel];

  let c = floor(mouseX / TILE_SIZE);
  let r = floor((mouseY - UI_HEIGHT) / TILE_SIZE);

  if (r < 0 || c < 0 || r >= level.rows || c >= level.cols) return;

  // Correct tile
  if (r === oddTile.r && c === oddTile.c) {
    if (currentLevel === levelsData.levels.length - 1) {
      gameState = "win";
    } else {
      currentLevel++;
      loadLevel(currentLevel);
    }
  }
  // Wrong tile
  else {
    gameState = "fail";
  }
}

// --------------------
// Reset game
// --------------------
function keyPressed() {
  if (key === " ") {
    currentLevel = 0;
    loadLevel(0);
  }
}
