// ============================================
// JOUR 24 : Perfectionist's Nightmare
// ============================================
let DESSIN = 24;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Grille presque parfaite mais avec des erreurs
  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      let x = 50 + i * 40;
      let y = 50 + j * 40;

      // Ajout d'erreurs aléatoires
      let err = (i * j) % 7 < 2 ? 3 : 0;

      LPRINT(`M${x + err},${y}`);
      LPRINT(`D${x + 30 + err},${y + err}`);
      LPRINT(`D${x + 30},${y + 30 + err}`);
      LPRINT(`D${x + err},${y + 30}`);
      LPRINT(`D${x + err},${y}`);
    }
  }

  TRACE();
}
