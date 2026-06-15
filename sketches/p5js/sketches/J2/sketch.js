// ============================================
// JOUR 2 : 12 Principles of Animation
// ============================================
let DESSIN = 2;
let NP = 480,
  PI = Math.PI;
let K = 12,
  CX = NP / 2,
  CY = NP / 2,
  R = NP * 0.4;

function setup() {
  INIT();

  // 12 cercles pour les 12 principes, avec "squash and stretch"
  for (let P = 0; P < K; P++) {
    let angle = (2 * PI * P) / K;
    let stretch = 1 + 0.3 * sin((P * PI) / 6); // effet squash/stretch
    let rx = R * 0.15 * stretch;
    let ry = (R * 0.15) / stretch;

    for (let I = 0; I < 360; I += 10) {
      let rad = (I * PI) / 180;
      let X = int(CX + cos(angle) * R * 0.6 + rx * cos(rad));
      let Y = int(CY + sin(angle) * R * 0.6 + ry * sin(rad));
      if (I == 0) LPRINT(`M${X},${Y}`);
      else LPRINT(`D${X},${Y}`);
    }
  }

  TRACE();
}
