let words = [
  "in", "the", "quiet", "shadows", "of", "the", "digital", "screen",
  "we", "find", "hidden", "stories", "waiting", "to", "be", "seen",
  "whispers", "of", "light", "dance", "across", "the", "room", "today",
  "hold", "onto", "silence", "before", "it", "fades", "away", "into", "memory"
];

let x = [];
let y = [];
let chosen = [];

let opacity = 255;
let myFont;

async function setup() {
  createCanvas(400, 400); 

  myFont = await loadFont("Minecraft.ttf");

  textSize(16);
  textAlign(CENTER, CENTER);
  rectMode(CENTER);
  textFont(myFont);

  let currentX = 30;
  let currentY = 45;
  let lineSpacing = 38;

  // position word
  for (let i = 0; i < words.length; i = i + 1) {
    let wordW = textWidth(words[i]) + 14;

    if (currentX + wordW > 370) {
      currentX = 30;
      currentY = currentY + lineSpacing;
    }

    x[i] = currentX + wordW / 2;
    y[i] = currentY;
    chosen[i] = false; 

    currentX = currentX + wordW + 8;
  }
}

function draw() {
  background(0); 

  let hasSelection = false;
  for (let i = 0; i < words.length; i = i + 1) {
    if (chosen[i] == true) {
      hasSelection = true;
    }
  }

  // fade words
  if (hasSelection == true) {
    if (opacity > 0) {
      opacity = opacity - 2; // decrease opacity over time
      if (opacity < 0) {
        opacity = 0; 
      }
    }
  } else {
    opacity = 255;
  }

  textFont(myFont); // Active font for rendering

  // words
  for (let i = 0; i < words.length; i = i + 1) {
    if (chosen[i] == true) {
      let wordW = textWidth(words[i]) + 14;
      noStroke();
      fill(200);
      rect(x[i], y[i], wordW, 28, 4);

      fill(20);
      text(words[i], x[i], y[i]);
    } else {
      noStroke();
      fill(220, opacity);
      text(words[i], x[i], y[i]);
    }
  }
}

// click on text
function mousePressed() {
  for (let i = 0; i < words.length; i = i + 1) {
    if (dist(mouseX, mouseY, x[i], y[i]) < 25) {
      if (chosen[i] == true) {
        chosen[i] = false; 
      } else {
        chosen[i] = true; 
      }
    }
  }
}