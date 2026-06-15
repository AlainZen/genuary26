// ============================================
// JOUR 28 : No Libraries, Only HTML
// ============================================
// Note: Celui-ci est difficile à adapter avec ce framework
// mais voici une version simplifiée
let DESSIN = 28;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Dessine avec des "divs" simulés (rectangles basiques)
  for (let i = 0; i < 20; i++) {
    let x = 50 + (i % 5) * 80;
    let y = 50 + int(i / 5) * 80;
    let w = 60;
    let h = 60;

    LPRINT(`M${x},${y}`);
    LPRINT(`D${x + w},${y}`);
    LPRINT(`D${x + w},${y + h}`);
    LPRINT(`D${x},${y + h}`);
    LPRINT(`D${x},${y}`);
  }

  TRACE();
}
