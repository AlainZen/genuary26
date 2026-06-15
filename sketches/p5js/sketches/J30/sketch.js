// ============================================
// JOUR 30 : It's Not a Bug, It's a Feature
// ============================================
let DESSIN = 30;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Code avec des "bugs" intentionnels qui créent du style
  for (let i = 0; i < 50; i++) {
    let x1 = (i * 73) % NP; // Bug: pas de distribution uniforme
    let y1 = (i * 97) % NP;
    let x2 = (i * 37) % NP;
    let y2 = (i * 53) % NP;

    LPRINT(`M${x1},${y1}`);
    LPRINT(`D${x2},${y2}`); // "Bug" qui crée des lignes chaotiques cool
  }

  TRACE();
}
