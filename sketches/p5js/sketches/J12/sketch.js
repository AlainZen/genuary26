// ============================================
// JOUR 12 : Boxes Only
// ============================================
let DESSIN = 12;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Que des rectangles
  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      if ((i + j) % 2 == 0) {
        let x = 50 + i * 35;
        let y = 50 + j * 35;
        let w = 30;
        let h = 30;

        LPRINT(`M${x},${y}`);
        LPRINT(`D${x + w},${y}`);
        LPRINT(`D${x + w},${y + h}`);
        LPRINT(`D${x},${y + h}`);
        LPRINT(`D${x},${y}`);
      }
    }
  }

  TRACE();
}
