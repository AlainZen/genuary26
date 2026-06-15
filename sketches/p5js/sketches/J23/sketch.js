// ============================================
// JOUR 23 : Transparency
// ============================================
let DESSIN = 23;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Cercles qui se chevauchent
  let circles = [
    { x: 200, y: 200, r: 80 },
    { x: 280, y: 200, r: 80 },
    { x: 240, y: 270, r: 80 },
  ];

  for (let C = 0; C < circles.length; C++) {
    for (let A = 0; A < 360; A += 5) {
      let rad = (A * PI) / 180;
      let X = int(circles[C].x + circles[C].r * cos(rad));
      let Y = int(circles[C].y + circles[C].r * sin(rad));
      if (A == 0) LPRINT(`M${X},${Y}`);
      else LPRINT(`D${X},${Y}`);
    }
  }

  TRACE();
}
