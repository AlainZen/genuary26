// ============================================
// JOUR 15 : Shadow Only (invisible object)
// ============================================
let DESSIN = 15;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  // Ombre d'un objet invisible
  let offsetX = 50;
  let offsetY = 50;

  // Ombre d'un cube
  LPRINT(`M${200 + offsetX},${300 + offsetY}`);
  LPRINT(`D${300 + offsetX},${300 + offsetY}`);
  LPRINT(`D${320 + offsetX},${280 + offsetY}`);
  LPRINT(`D${320 + offsetX},${180 + offsetY}`);
  LPRINT(`D${220 + offsetX},${180 + offsetY}`);
  LPRINT(`D${200 + offsetX},${200 + offsetY}`);
  LPRINT(`D${200 + offsetX},${300 + offsetY}`);

  TRACE();
}
