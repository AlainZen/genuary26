// ============================================
// JOUR 25 : Organic Geometry
// ============================================
let DESSIN = 25;
let NP = 480,
  PI = Math.PI;
let CX = NP / 2,
  CY = NP / 2;

function setup() {
  INIT();

  // Formes géométriques avec variation organique
  for (let layer = 0; layer < 5; layer++) {
    let sides = 6;
    let r = 50 + layer * 30;

    for (let i = 0; i <= sides; i++) {
      let angle = (2 * PI * i) / sides;
      let noise = 10 * sin((layer * i * PI) / 3);
      let X = int(CX + (r + noise) * cos(angle));
      let Y = int(CY + (r + noise) * sin(angle));
      if (i == 0) LPRINT(`M${X},${Y}`);
      else LPRINT(`D${X},${Y}`);
    }
  }

  TRACE();
}
