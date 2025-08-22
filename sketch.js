let flash = false;
let flashStartTime = 0;
let flashDuration = 100; // milliseconds

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
}

function draw() {
  // Check if strobe is active
  if (flash && millis() - flashStartTime < flashDuration) {
    background(250,); // White flash
    return; // Skip drawing ellipses during flash
  } else {
    flash = false; // Turn off flash
    background(0);
  }

  let y = height / 2;
  let spacing = width / 4;
  let dotSize = 100;

  let redX = width / 2;
  let blueStartX = spacing;
  let greenStartX = width - spacing;

  let d = abs(mouseX - width / 2);
  let amt = map(constrain(d, 0, width / 2), width / 2, 0, 0, 1);

  let blueX = lerp(blueStartX, redX, amt);
  let greenX = lerp(greenStartX, redX, amt);

  // Shake
  let shakeRange = 1;
  let shake = () => random(-shakeRange, shakeRange);

  // Draw green dot
  fill(0, 255, 0);
  ellipse(greenX + shake(), y + shake(), dotSize, dotSize);

  // Draw blue dot
  fill(0, 0, 255);
  ellipse(blueX + shake(), y + shake(), dotSize, dotSize);

  // Draw red dot
  fill(255, 0, 0);
  ellipse(redX + shake(), y + shake(), dotSize, dotSize);

  // Check overlap with red dot
  if (abs(blueX - redX) < 5 && abs(greenX - redX) < 5) {
    flash = true;
    flashStartTime = millis();
  }
}
