// ============================================
// JOUR 11 : Quine (self-replicating code)
// ============================================
let DESSIN = 11;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Dessine le code lui-même en forme géométrique
  let code = "INIT LPRINT TRACE";
  let x = 100,
    y = 200;

  for (let i = 0; i < code.length; i++) {
    // Chaque lettre = petit carré
    let char_x = x + i * 15;
    LPRINT(`M${char_x},${y}`);
    LPRINT(`D${char_x + 10},${y}`);
    LPRINT(`D${char_x + 10},${y + 10}`);
    LPRINT(`D${char_x},${y + 10}`);
    LPRINT(`D${char_x},${y}`);
  }

  TRACE();
}
