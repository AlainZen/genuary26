// ============================================
// JOUR 14 : Everything Fits Perfectly
// ============================================
let DESSIN = 14;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Pavage parfait de triangles
  let size = 40;
  for (let i = 0; i < 12; i++) {
    for (let j = 0; j < 12; j++) {
      let x = i * size;
      let y = j * size;

      LPRINT(`M${x},${y}`);
      LPRINT(`D${x + size},${y}`);
      LPRINT(`D${x + size / 2},${y + size}`);
      LPRINT(`D${x},${y}`);
    }
  }

  TRACE();
}
