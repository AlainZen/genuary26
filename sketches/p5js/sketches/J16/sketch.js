// ============================================
// JOUR 16 : Order and Disorder — ANIMATED
// ============================================
let t = 0;
let orderLines = [];
let chaosParticles = [];

function setup() {
  createCanvas(480, 480);
  frameRate(30);
  colorMode(HSB, 360, 100, 100, 100);

  for (let i = 0; i < 12; i++) {
    orderLines.push({ x: 50 + i * 30, phase: i * 0.3 });
  }
  for (let i = 0; i < 60; i++) {
    chaosParticles.push({
      x: random(260, 440),
      y: random(80, 400),
      vx: random(-1.5, 1.5),
      vy: random(-1.5, 1.5),
      size: random(3, 10),
      hue: random(0, 60),
      life: random(TWO_PI)
    });
  }
}

function draw() {
  t += 0.025;
  background(0, 0, 6, 18);

  // Séparateur
  stroke(0, 0, 30);
  strokeWeight(1);
  line(240, 0, 240, 480);

  // Étiquettes
  noStroke();
  fill(120, 60, 80);
  textSize(9);
  textFont('monospace');
  text('ORDER', 60, 30);
  fill(0, 70, 80);
  text('DISORDER', 300, 30);

  // Côté ORDER - lignes qui oscillent harmonieusement
  for (let l of orderLines) {
    let yBase = 240;
    let amp = 80 * sin(t + l.phase);
    stroke(180 + l.phase * 10, 60, 90, 80);
    strokeWeight(1.5);
    noFill();
    beginShape();
    for (let y = 50; y < 440; y += 4) {
      let wave = sin(y * 0.02 + t + l.phase) * 15;
      vertex(l.x + wave, y);
    }
    endShape();

    // Point lumineux qui monte/descend
    let py = yBase + amp;
    noStroke();
    fill(180 + l.phase * 10, 80, 100, 90);
    ellipse(l.x, py, 5, 5);
  }

  // Côté CHAOS - particules qui s'agitent
  for (let p of chaosParticles) {
    p.x += p.vx + sin(t * 2 + p.life) * 0.8;
    p.y += p.vy + cos(t * 1.5 + p.life) * 0.8;
    p.life += 0.04;

    if (p.x < 260) { p.x = 260; p.vx *= -1; }
    if (p.x > 440) { p.x = 440; p.vx *= -1; }
    if (p.y < 50) { p.y = 50; p.vy *= -1; }
    if (p.y > 440) { p.y = 440; p.vy *= -1; }

    let alpha = 60 + 40 * sin(p.life);
    noStroke();
    fill(p.hue + t * 10 % 60, 80, 95, alpha);
    ellipse(p.x, p.y, p.size * (0.8 + 0.4 * sin(p.life * 2)));

    // Traînée
    fill(p.hue + t * 10 % 60, 60, 80, alpha * 0.3);
    ellipse(p.x - p.vx * 4, p.y - p.vy * 4, p.size * 0.5);
  }
}
