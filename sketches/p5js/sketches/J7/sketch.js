// ============================================
// JOUR 7 : Boolean Algebra
// ============================================
let DESSIN = 7;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Diagramme de Venn avec opérations booléennes
  let circles = [
    { x: NP / 2 - 60, y: NP / 2 - 30, r: 80 },
    { x: NP / 2 + 60, y: NP / 2 - 30, r: 80 },
    { x: NP / 2, y: NP / 2 + 50, r: 80 },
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
