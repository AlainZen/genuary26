// ============================================
// JOUR 27 : Lifeform
// ============================================
let DESSIN = 27;
let NP = 480,
  PI = Math.PI;
let CX = NP / 2,
  CY = NP / 2;

function setup() {
  INIT();

  // Forme organique qui ressemble à une créature
  let segments = 20;

  for (let s = 0; s < segments; s++) {
    let angle = (s / segments) * PI * 2;
    let r = 80 + 40 * sin((s * PI) / 5) + 20 * cos((s * PI) / 3);

    let X = int(CX + r * cos(angle));
    let Y = int(CY + r * sin(angle));

    if (s == 0) LPRINT(`M${X},${Y}`);
    else LPRINT(`D${X},${Y}`);

    // "Tentacules"
    if (s % 3 == 0) {
      let tx = X + int(50 * cos(angle + PI / 4));
      let ty = Y + int(50 * sin(angle + PI / 4));
      LPRINT(`D${tx},${ty}`);
      LPRINT(`M${X},${Y}`);
    }
  }

  TRACE();
}
