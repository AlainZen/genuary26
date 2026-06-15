// ============================================
// JOUR 22 : Pen Plotter Ready
// ============================================
let DESSIN = 22;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Lignes continues, pas de remplissage
  for (let y = 50; y < NP - 50; y += 20) {
    LPRINT(`M50,${y}`);
    for (let x = 50; x < NP - 50; x += 10) {
      let wave = y + 15 * sin((x * PI) / 50);
      LPRINT(`D${x},${int(wave)}`);
    }
  }

  TRACE();
}
