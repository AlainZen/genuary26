// ============================================
// JOUR 21 : Bauhaus Poster
// ============================================
let DESSIN = 21;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Formes géométriques Bauhaus
  // Grand cercle
  for (let A = 0; A < 360; A += 5) {
    let rad = (A * PI) / 180;
    let X = int(150 + 100 * cos(rad));
    let Y = int(150 + 100 * sin(rad));
    if (A == 0) LPRINT(`M${X},${Y}`);
    else LPRINT(`D${X},${Y}`);
  }

  // Rectangle
  LPRINT(`M300,80`);
  LPRINT(`D420,80`);
  LPRINT(`D420,300`);
  LPRINT(`D300,300`);
  LPRINT(`D300,80`);

  // Triangle
  LPRINT(`M240,320`);
  LPRINT(`D340,320`);
  LPRINT(`D290,420`);
  LPRINT(`D240,320`);

  TRACE();
}
