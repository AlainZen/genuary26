// ============================================
// JOUR 5 : Write "GENUARY" sans font
// ============================================
let DESSIN = 5;
let NP = 480,
  PI = Math.PI;

function setup() {
  INIT();

  let letters = [
    [
      [0, 0],
      [0, 20],
      [20, 20],
      [20, 0],
      [20, 10],
      [0, 10],
    ], // G
    [
      [25, 0],
      [25, 20],
      [45, 20],
      [25, 10],
      [45, 10],
    ], // E
    [
      [50, 0],
      [50, 20],
      [70, 0],
    ], // N
    [
      [75, 20],
      [75, 0],
      [95, 0],
      [95, 20],
    ], // U
    [
      [100, 20],
      [110, 0],
      [120, 20],
    ], // A
    [
      [125, 0],
      [125, 20],
      [145, 20],
      [125, 15],
      [145, 15],
    ], // R
    [
      [150, 0],
      [150, 10],
      [170, 10],
      [150, 20],
    ], // Y
  ];

  let scale = 1.5;
  let offsetX = 80;
  let offsetY = 200;

  for (let L = 0; L < letters.length; L++) {
    for (let P = 0; P < letters[L].length; P++) {
      let X = int(offsetX + letters[L][P][0] * scale);
      let Y = int(offsetY + letters[L][P][1] * scale);
      if (P == 0) LPRINT(`M${X},${Y}`);
      else LPRINT(`D${X},${Y}`);
    }
  }

  TRACE();
}
