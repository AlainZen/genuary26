// ============================================
// JOUR 19 : 16x16
// ============================================
let DESSIN = 19;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  let grid = 16;
  let size = NP / grid;

  for (let i = 0; i < grid; i++) {
    for (let j = 0; j < grid; j++) {
      if ((i * j) % 5 < 2) {
        let x = i * size;
        let y = j * size;
        LPRINT(`M${int(x)},${int(y)}`);
        LPRINT(`D${int(x + size)},${int(y + size)}`);
      }
    }
  }

  TRACE();
}
