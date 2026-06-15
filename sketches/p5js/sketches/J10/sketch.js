// ============================================
// JOUR 10 : Polar Coordinates
// ============================================
let DESSIN = 10;
let NP = 480,
  PI = Math.PI;
let CX = NP / 2,
  CY = NP / 2;

function setup() {
  INIT();

  // Rose polaire
  let K = 7;
  for (let theta = 0; theta < 360; theta += 2) {
    let rad = (theta * PI) / 180;
    let r = 150 * cos(K * rad);
    let X = int(CX + r * cos(rad));
    let Y = int(CY + r * sin(rad));
    if (theta == 0) LPRINT(`M${X},${Y}`);
    else LPRINT(`D${X},${Y}`);
  }

  TRACE();
}
