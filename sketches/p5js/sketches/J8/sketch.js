// ============================================
// JOUR 8 : A City — ANIMATED
// ============================================
let buildings = [];
let stars = [];
let t = 0;

function setup() {
  createCanvas(480, 480);
  frameRate(30);
  // Génère les buildings
  for (let i = 0; i < 18; i++) {
    let x = i * 27;
    let h = 80 + ((i * 17 + 30) % 220);
    let w = 22;
    let windows = [];
    for (let wy = 0; wy < floor(h / 18); wy++) {
      for (let wx = 0; wx < floor(w / 10); wx++) {
        windows.push({
          x: wx * 10 + 3,
          y: wy * 18 + 6,
          on: random() > 0.4,
          flicker: random() > 0.85
        });
      }
    }
    buildings.push({ x, h, w, windows });
  }
  // Étoiles
  for (let i = 0; i < 80; i++) {
    stars.push({ x: random(480), y: random(200), size: random(0.5, 2), twinkle: random(TWO_PI) });
  }
}

function draw() {
  t += 0.02;
  // Ciel dégradé nuit
  for (let y = 0; y < 300; y++) {
    let c = lerpColor(color(5, 5, 30), color(20, 10, 50), y / 300);
    stroke(c);
    line(0, y, 480, y);
  }

  // Étoiles
  noStroke();
  for (let s of stars) {
    let alpha = 150 + 100 * sin(t * 1.5 + s.twinkle);
    fill(255, 255, 200, alpha);
    ellipse(s.x, s.y, s.size);
  }

  // Lune
  fill(255, 250, 200, 200);
  noStroke();
  ellipse(400, 60, 35, 35);
  fill(20, 10, 50);
  ellipse(408, 55, 30, 30);

  // Sol
  fill(10, 8, 20);
  noStroke();
  rect(0, 380, 480, 100);

  // Reflet dans l'eau
  for (let b of buildings) {
    for (let w of b.windows) {
      if (w.on) {
        let alpha = 30 + 20 * sin(t * 3 + w.x);
        fill(255, 220, 100, alpha);
        rect(b.x + w.x, 390 + w.y * 0.3, 5, 3);
      }
    }
  }

  // Buildings
  for (let b of buildings) {
    let bx = b.x;
    let by = 380 - b.h;

    // Façade
    fill(15, 12, 35);
    stroke(40, 35, 70);
    strokeWeight(0.5);
    rect(bx, by, b.w, b.h);

    // Fenêtres
    noStroke();
    for (let w of b.windows) {
      if (w.flicker && random() > 0.98) w.on = !w.on;
      if (w.on) {
        let flicker = w.flicker ? 0.8 + 0.2 * noise(t * 5 + w.x + w.y) : 1;
        fill(255, 220 * flicker, 100 * flicker, 220 * flicker);
        rect(bx + w.x, by + w.y, 5, 8);
      } else {
        fill(30, 25, 50, 180);
        rect(bx + w.x, by + w.y, 5, 8);
      }
    }

    // Antenne
    stroke(60, 50, 90);
    strokeWeight(1);
    line(bx + b.w / 2, by, bx + b.w / 2, by - 15);
    fill(255, 50, 50, 150 + 100 * sin(t * 3));
    noStroke();
    ellipse(bx + b.w / 2, by - 16, 3, 3);
  }

  // Route
  fill(20, 18, 35);
  noStroke();
  rect(0, 375, 480, 8);
  stroke(255, 220, 50, 40);
  strokeWeight(1);
  setLineDash([10, 15]);
  line(0, 379, 480, 379);
  setLineDash([]);
}

function setLineDash(list) {
  drawingContext.setLineDash(list);
}
