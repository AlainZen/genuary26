// ============================================
// JOUR 6 : Lights ON/OFF
// ============================================
let DESSIN = 6;
let NP = 480,
  PI = Math.PI;
let LIGHTS = true; // Toggle ça pour voir la différence

function setup() {
  INIT();

  let K = LIGHTS ? 8 : 16;
  let R = LIGHTS ? NP * 0.3 : NP * 0.4;
  let CX = NP / 2,
    CY = NP / 2;

  for (let I = 0; I < K; I++) {
    for (let J = 0; J < 360; J += 10) {
      let angle = (J * PI) / 180;
      let r = R + (LIGHTS ? 20 * sin((I * PI) / 4) : 0);
      let X = int(CX + r * cos(angle + (I * PI) / K));
      let Y = int(CY + r * sin(angle + (I * PI) / K));
      if (J == 0) LPRINT(`M${X},${Y}`);
      else LPRINT(`D${X},${Y}`);
    }
  }

  TRACE();
}
