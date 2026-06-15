// ============================================
// JOUR 29 : Genetic Evolution — ANIMATED
// ============================================
let population = [];
let t = 0;
let genTimer = 0;
let genCount = 0;

function setup() {
  createCanvas(480, 480);
  frameRate(30);
  colorMode(HSB, 360, 100, 100, 100);
  initPop();
}

function initPop() {
  population = [];
  for (let i = 0; i < 8; i++) {
    population.push({
      sides: 3 + i,
      r: 35,
      hue: i * 45,
      x: 80 + (i % 4) * 100,
      y: 110 + floor(i / 4) * 230,
      rot: 0,
      rotSpeed: random(-0.02, 0.02),
      scale: 1,
      fitness: random(0.5, 1)
    });
  }
}

function drawPoly(cx, cy, r, sides, rot) {
  beginShape();
  for (let i = 0; i <= sides; i++) {
    let angle = (TWO_PI * i) / sides + rot;
    vertex(cx + r * cos(angle), cy + r * sin(angle));
  }
  endShape(CLOSE);
}

function draw() {
  t += 0.02;
  genTimer++;
  background(0, 0, 5, 15);

  // Titre génération
  noStroke();
  fill(0, 0, 50);
  textSize(9);
  textFont('monospace');
  text(`GEN ${genCount}`, 10, 20);

  // Nouvelle génération toutes les 120 frames
  if (genTimer > 120) {
    genTimer = 0;
    genCount++;
    // Mutation : ajoute des côtés progressivement
    for (let p of population) {
      if (random() > 0.5) p.sides = constrain(p.sides + floor(random(-1, 2)), 3, 20);
      p.hue = (p.hue + random(-15, 15) + 360) % 360;
      p.fitness = random(0.4, 1);
      p.rotSpeed = random(-0.03, 0.03);
    }
  }

  let progress = genTimer / 120;

  for (let p of population) {
    p.rot += p.rotSpeed;
    let pulse = 1 + 0.08 * sin(t * 2 + p.hue);

    // Glow externe
    for (let g = 3; g > 0; g--) {
      noFill();
      stroke(p.hue, 70, 90, 15 * p.fitness);
      strokeWeight(g * 4);
      drawPoly(p.x, p.y, p.r * pulse + g * 3, p.sides, p.rot);
    }

    // Forme principale
    stroke(p.hue, 60, 95, 90);
    strokeWeight(1.5);
    fill(p.hue, 50, 20, 60);
    drawPoly(p.x, p.y, p.r * pulse, p.sides, p.rot);

    // Label
    noStroke();
    fill(p.hue, 40, 90, 80);
    textSize(9);
    textAlign(CENTER);
    text(`${p.sides} côtés`, p.x, p.y + p.r + 18);
    textAlign(LEFT);

    // Barre fitness
    let bw = 50;
    fill(0, 0, 20);
    rect(p.x - bw/2, p.y + p.r + 22, bw, 4);
    fill(p.hue, 80, 90);
    rect(p.x - bw/2, p.y + p.r + 22, bw * p.fitness * progress, 4);
  }

  // Lignes de connexion entre voisins (réseau génétique)
  for (let i = 0; i < population.length - 1; i++) {
    let a = population[i], b = population[i + 1];
    let alpha = 10 + 10 * sin(t + i);
    stroke(a.hue, 40, 60, alpha);
    strokeWeight(0.5);
    line(a.x, a.y, b.x, b.y);
  }
}
