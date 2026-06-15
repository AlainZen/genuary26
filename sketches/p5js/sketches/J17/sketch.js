// ============================================
// JOUR 17 : Wallpaper Group
// ============================================
let DESSIN = 17;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Pattern p4m (symétrie carrée)
  let size = 60;
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      let x = i * size;
      let y = j * size;

      LPRINT(`M${x},${y}`);
      LPRINT(`D${x + size},${y + size}`);
      LPRINT(`M${x + size},${y}`);
      LPRINT(`D${x},${y + size}`);
    }
  }

  TRACE();
}
