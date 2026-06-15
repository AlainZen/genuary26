// ============================================
// JOUR 9 : Crazy Automaton — ANIMATED
// ============================================
let GRID = 60;
let cells, next;
let cellSize;
let generation = 0;

function setup() {
  let canvas = createCanvas(480, 480);
  cellSize = 480 / GRID;
  frameRate(12);
  colorMode(HSB, 360, 100, 100, 100);
  cells = [];
  next = [];
  for (let i = 0; i < GRID; i++) {
    cells[i] = [];
    next[i] = [];
    for (let j = 0; j < GRID; j++) {
      cells[i][j] = random() > 0.7 ? 1 : 0;
      next[i][j] = 0;
    }
  }
}

function countNeighbors(x, y) {
  let sum = 0;
  for (let i = -1; i <= 1; i++) {
    for (let j = -1; j <= 1; j++) {
      if (i === 0 && j === 0) continue;
      let col = (x + i + GRID) % GRID;
      let row = (y + j + GRID) % GRID;
      sum += cells[col][row];
    }
  }
  return sum;
}

function draw() {
  background(0, 0, 8);

  for (let i = 0; i < GRID; i++) {
    for (let j = 0; j < GRID; j++) {
      let n = countNeighbors(i, j);
      if (cells[i][j] === 1) {
        next[i][j] = (n === 2 || n === 3) ? 1 : 0;
      } else {
        next[i][j] = (n === 3) ? 1 : 0;
      }

      if (cells[i][j] === 1) {
        let hue = (generation * 2 + i * 3 + j * 2) % 360;
        noStroke();
        fill(hue, 80, 95, 90);
        rect(i * cellSize, j * cellSize, cellSize - 0.5, cellSize - 0.5);
      }
    }
  }

  let temp = cells;
  cells = next;
  next = temp;
  generation++;

  // reset si tout meurt
  let alive = 0;
  for (let i = 0; i < GRID; i++)
    for (let j = 0; j < GRID; j++)
      alive += cells[i][j];
  if (alive < 10) {
    for (let i = 0; i < GRID; i++)
      for (let j = 0; j < GRID; j++)
        cells[i][j] = random() > 0.7 ? 1 : 0;
  }
}
