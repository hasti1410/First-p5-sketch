function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(240);
  for (let i = 0; i < 50; i++) {
    let x1 = random(width);
    let y1 = random(height);
    let x2 = x1 + sin(frameCount * 0.05 + i) * 20;
    let y2 = y1 + cos(frameCount * 0.05 + i) * 20;
    line(x1, y1, x2, y2);
  }
}
