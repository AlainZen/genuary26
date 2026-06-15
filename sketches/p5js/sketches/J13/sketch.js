// ============================================
// JOUR 13 : Self Portrait
// ============================================
let DESSIN = 13;
let NP = 480,
  PI = Math.PI;
let CX = NP / 2,
  CY = NP / 2;

function setup() {
  INIT();

  // Visage basique
  // Tête
  for (let A = 0; A < 360; A += 5) {
    let rad = (A * PI) / 180;
    let X = int(CX + 100 * cos(rad));
    let Y = int(CY + 120 * sin(rad));
    if (A == 0) LPRINT(`M${X},${Y}`);
    else LPRINT(`D${X},${Y}`);
  }

  // Yeux
  for (let E = 0; E < 2; E++) {
    let ex = CX + (E == 0 ? -40 : 40);
    for (let A = 0; A < 360; A += 10) {
      let rad = (A * PI) / 180;
      let X = int(ex + 15 * cos(rad));
      let Y = int(CY - 30 + 15 * sin(rad));
      if (A == 0) LPRINT(`M${X},${Y}`);
      else LPRINT(`D${X},${Y}`);
    }
  }

  // Bouche (sourire)
  for (let A = 0; A < 180; A += 5) {
    let rad = (A * PI) / 180;
    let X = int(CX + 50 * cos(rad + PI));
    let Y = int(CY + 40 + 30 * sin(rad));
    if (A == 0) LPRINT(`M${X},${Y}`);
    else LPRINT(`D${X},${Y}`);
  }

  TRACE();
}
