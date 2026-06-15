// ============================================
// JOUR 1 : One color, one shape — ANIMATED
// ============================================
let t = 0;
let rings = [];

function setup() {
  createCanvas(480, 480);
  frameRate(30);
  colorMode(HSB, 360, 100, 100, 100);
}

function draw() {
  t += 0.02;
  background(220, 30, 8, 25);

  let cx = 240, cy = 240;

  // Ondes qui s'expandent depuis le centre
  if (frameCount % 20 === 0) {
    rings.push({ r: 0, alpha: 90 });
  }
  for (let i = rings.length - 1; i >= 0; i--) {
    rings[i].r += 3;
    rings[i].alpha -= 1.5;
    if (rings[i].alpha <= 0) { rings.splice(i, 1); continue; }
    noFill();
    stroke(220, 60, 90, rings[i].alpha);
    strokeWeight(1);
    ellipse(cx, cy, rings[i].r * 2, rings[i].r * 2);
  }

  // Cercle central qui pulse
  let baseR = 140;
  for (let layer = 5; layer > 0; layer--) {
    let r = baseR * (1 + 0.06 * sin(t * 2)) + layer * 8;
    let alpha = 6 * layer;
    noFill();
    stroke(220, 70, 90, alpha);
    strokeWeight(layer * 2);
    ellipse(cx, cy, r * 2, r * 2);
  }

  // Cercle principal
  stroke(220, 80, 98, 95);
  strokeWeight(2);
  noFill();
  let r = baseR * (1 + 0.06 * sin(t * 2));
  ellipse(cx, cy, r * 2, r * 2);

  // Points sur le cercle
  for (let i = 0; i < 12; i++) {
    let angle = (TWO_PI * i / 12) + t * 0.3;
    let px = cx + r * cos(angle);
    let py = cy + r * sin(angle);
    fill(220, 60, 100);
    noStroke();
    ellipse(px, py, 5, 5);
  }

  // Point central
  fill(220, 90, 100, 90);
  noStroke();
  ellipse(cx, cy, 8 + 4 * sin(t * 3), 8 + 4 * sin(t * 3));
}
