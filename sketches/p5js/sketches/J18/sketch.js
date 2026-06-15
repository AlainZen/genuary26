// ============================================
// JOUR 18 : Unexpected Path
// ============================================
let DESSIN = 18;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Ligne qui change de direction selon une règle simple
  let x = 50,
    y = 50;
  let dir = 0;
  LPRINT(`M${x},${y}`);

  for (let i = 0; i < 100; i++) {
    // Change direction si multiple de 7
    if (i % 7 == 0) dir = (dir + 90) % 360;

    let rad = (dir * PI) / 180;
    x += int(20 * cos(rad));
    y += int(20 * sin(rad));

    x = Math.max(10, Math.min(x, NP - 10));
    y = Math.max(10, Math.min(y, NP - 10));

    LPRINT(`D${x},${y}`);
  }

  TRACE();
}
