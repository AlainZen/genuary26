// ============================================
// JOUR 31 : GLSL Day — Shader simulation ANIMATED
// ============================================
let t = 0;

function setup() {
  createCanvas(480, 480);
  frameRate(30);
  colorMode(HSB, 1, 1, 1, 1);
  noStroke();
}

function draw() {
  t += 0.025;
  loadPixels();
  let d = pixelDensity();

  for (let x = 0; x < width; x += 2) {
    for (let y = 0; y < height; y += 2) {
      let u = x / width;
      let v = y / height;

      // Shader-like math
      let cx = u - 0.5, cy = v - 0.5;
      let r = sqrt(cx * cx + cy * cy);
      let angle = atan2(cy, cx);

      let pattern1 = sin(r * 20 - t * 3) * cos(angle * 6 + t);
      let pattern2 = sin(u * 15 + t * 2) * sin(v * 15 - t * 1.5);
      let combined = (pattern1 + pattern2) * 0.5;

      let hue = (combined * 0.3 + t * 0.05) % 1;
      if (hue < 0) hue += 1;
      let sat = 0.7 + 0.3 * abs(pattern1);
      let bri = 0.4 + 0.6 * ((combined + 1) * 0.5);

      let c = color(hue, sat, bri);
      let idx = 4 * d * d * (y * width + x);
      for (let dy = 0; dy < 2 * d; dy++) {
        for (let dx = 0; dx < 2 * d; dx++) {
          let i = 4 * (((y * d + dy) * width * d) + (x * d + dx));
          pixels[i]   = red(c);
          pixels[i+1] = green(c);
          pixels[i+2] = blue(c);
          pixels[i+3] = 255;
        }
      }
    }
  }
  updatePixels();
}
