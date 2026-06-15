// ============================================
// JOUR 26 : Recursive Grids — ANIMATED
// ============================================
let t = 0;

function setup() {
  createCanvas(480, 480);
  frameRate(30);
  colorMode(HSB, 360, 100, 100, 100);
}

function drawGrid(x, y, size, depth) {
  if (depth <= 0 || size < 18) return;
  let half = size / 2;
  let hue = (depth * 60 + t * 30) % 360;
  let alpha = 40 + depth * 18;
  let sw = depth * 0.6;

  stroke(hue, 60, 90, alpha);
  strokeWeight(sw);
  noFill();
  rect(x, y, size, size);

  // Lignes internes
  stroke(hue, 40, 70, alpha * 0.6);
  strokeWeight(sw * 0.5);
  line(x + half, y, x + half, y + size);
  line(x, y + half, x + size, y + half);

  // Récursion diagonale avec offset animé
  let offset = sin(t * 0.5 + depth) * 5;
  if (depth % 2 === 0) {
    drawGrid(x + offset, y + offset, half - offset, depth - 1);
    drawGrid(x + half - offset, y + half - offset, half + offset, depth - 1);
  } else {
    drawGrid(x + half + offset, y + offset, half - offset, depth - 1);
    drawGrid(x + offset, y + half + offset, half - offset, depth - 1);
  }
}

function draw() {
  t += 0.02;
  background(0, 0, 5, 20);
  drawGrid(30, 30, 420, 5);

  // Centre glow
  noStroke();
  for (let r = 20; r > 0; r -= 4) {
    fill((t * 40) % 360, 60, 90, r * 0.8);
    ellipse(240, 240, r * 3, r * 3);
  }
}
