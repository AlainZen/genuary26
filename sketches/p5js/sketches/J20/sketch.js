// ============================================
// JOUR 20 : One Line
// ============================================
let DESSIN = 20;
let NP = 480,
  PI = Math.PI;
let CX = NP / 2,
  CY = NP / 2;

function setup() {
  INIT();

  // Spirale continue
  let maxR = NP * 0.45;
  let turns = 10;

  for (let i = 0; i <= 360 * turns; i += 5) {
    let r = (i / (360 * turns)) * maxR;
    let rad = (i * PI) / 180;
    let X = int(CX + r * cos(rad));
    let Y = int(CY + r * sin(rad));
    if (i == 0) LPRINT(`M${X},${Y}`);
    else LPRINT(`D${X},${Y}`);
  }

  TRACE();
}
