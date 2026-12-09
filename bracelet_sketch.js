let letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K","L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V","W", "X", "Y", "Z"];

let beadX = [];
let beadY = [];
let selectedBead = -1;
let myFont; 

async function setup() {
  createCanvas(400, 400);  
  angleMode(DEGREES);     
  textAlign(CENTER, CENTER);
  textFont('Minecraft');


  myFont = await ("Minecraft.ttf");

  // random bead placement
  for (let i = 0; i < letters.length; i = i + 1) {
    beadX[i] = random(40, 360);
    beadY[i] = random(345, 385);
  }
}

function draw() {
  background(0); 

  // string
  noFill();
  stroke(140);
  strokeWeight(4);
  
  line(70, 80, 330, 80);          // row 1
  arc(330, 120, 80, 80, -90, 90); // top turn
  line(70, 160, 330, 160);        // row 2
  arc(70, 200, 80, 80, 90, 270);  // middle turn
  line(70, 240, 330, 240);        // row 3
  arc(330, 280, 80, 80, -90, 90); // bottom turn
  line(70, 320, 330, 320);        // row 4

  // move bead
  if (selectedBead != -1) {
    beadX[selectedBead] = mouseX;
    beadY[selectedBead] = mouseY;

    // snap
    if (mouseX >= 70 && mouseX <= 330) {
      if (mouseY > 65 && mouseY < 95) {
        beadY[selectedBead] = 80;
      }
      if (mouseY > 145 && mouseY < 175) {
        beadY[selectedBead] = 160;
      }
      if (mouseY > 225 && mouseY < 255) {
        beadY[selectedBead] = 240;
      }
      if (mouseY > 305 && mouseY < 335) {
        beadY[selectedBead] = 320;
      }
    }

    // top corner
    let d1 = dist(mouseX, mouseY, 330, 120);
    if (mouseX > 320 && d1 < 60) {
      beadY[selectedBead] = mouseY;
      if (mouseY <= 120) {
        beadX[selectedBead] = map(mouseY, 80, 120, 330, 370);
      } else {
        beadX[selectedBead] = map(mouseY, 120, 160, 370, 330);
      }
    }

    // middle corner
    let d2 = dist(mouseX, mouseY, 70, 200);
    if (mouseX < 80 && d2 < 60) {
      beadY[selectedBead] = mouseY;
      if (mouseY <= 160) {
        beadX[selectedBead] = map(mouseY, 160, 200, 70, 30);
      } else {
        beadX[selectedBead] = map(mouseY, 200, 240, 30, 70);
      }
    }

    // bottom corner
    let d3 = dist(mouseX, mouseY, 330, 280);
    if (mouseX > 320 && d3 < 60) {
      beadY[selectedBead] = mouseY;
      if (mouseY <= 280) {
        beadX[selectedBead] = map(mouseY, 240, 280, 330, 370);
      } else {
        beadX[selectedBead] = map(mouseY, 280, 320, 370, 330);
      }
    }
  }

  // beads
  for (let i = 0; i < letters.length; i = i + 1) {
    fill(220);
    noStroke();
    circle(beadX[i], beadY[i], 34);

    fill(60);
    noStroke();
    textSize(16);
    textFont(myFont);
    text(letters[i], beadX[i], beadY[i]);
  }
}

// drag interaction
function mousePressed() {
  for (let i = letters.length - 1; i >= 0; i = i - 1) {
    if (dist(mouseX, mouseY, beadX[i], beadY[i]) < 17) {
      selectedBead = i;
    }
  }
}

function mouseReleased() {
  selectedBead = -1;
}