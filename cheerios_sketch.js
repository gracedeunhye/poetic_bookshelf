let angle = 0;
let verbs = ["I want...", "I fear...", "I forget...", "I crave...", "I hide...", "We need..."];
let objects = [
  "the truth", "nothing", "everything", "tomorrow", "silence", "a spark", 
  "love", "freedom", "denial", "that is", "for", "can be", "yet"
];
let chosenTitle = "I want...";

let xPositions = [];
let yPositions = [];
let myFont;

async function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);  
  rectMode(CENTER);
  textFont('Minecraft');

  myFont = await ("Minecraft.ttf");

  chosenTitle = random(verbs);
    
  for (let i = 0; i < objects.length; i++) {
    xPositions[i] = random(130, 270); 
    yPositions[i] = random(130, 270); 
  }
}

function draw() {
  background(0);
  noStroke();

  // corner text
  textSize(20);
  textFont(myFont);
  fill("rgb(255, 130, 160)");
  noStroke();
  text(chosenTitle, 40, 50); 
  
  // bowl
  fill("rgb(40, 40, 50)"); 
  circle(210, 225, 300);
  fill("rgb(175, 210, 245)"); 
  circle(200, 200, 300);
  fill("rgb(215, 238, 255)"); 
  circle(200, 200, 275);

  // milk
  fill(255);
  circle(200, 200, 250);

  // clip
  push();
  beginClip(); 
  circle(200, 200, 250); 
  endClip(); 

  push();
  translate(mouseX, mouseY);
  rotate(15); 

  // milk ripples 
  stroke(225, 230, 235); 
  strokeWeight(3);
  
  let ripple1 = (millis() / 40);
  circle(0, 0, 60 + ripple1);
  
  let ripple2 = ((millis() / 20) % 40); 
  circle(0, 0, 60 + ripple2);
  pop();                     

  // cereal
  textSize(22);
  textAlign(CENTER, CENTER);
  textFont(myFont);
  fill("rgb(255, 215, 130)");
  noStroke();

  for (let i = 0; i < objects.length; i++) {
    let sentence = objects[i];
    let currentX = xPositions[i];
    let currentY = yPositions[i];

    let xDiff = mouseX - currentX;
    let yDiff = mouseY - currentY;

    // spoon collision
    text(sentence, currentX, currentY);
    
    if (xDiff > -30 && xDiff < 30 && yDiff > -15 && yDiff < 15) {
      if (currentX < mouseX) currentX -= 10; // left
      if (currentX > mouseX) currentX += 10; // right
      if (currentY < mouseY) currentY -= 10; // up
      if (currentY > mouseY) currentY += 10; // down
    }

    if (dist(currentX, currentY, width / 2, height / 2) < 120) {
      xPositions[i] = currentX;
      yPositions[i] = currentY;
      text(sentence, currentX, currentY);
    }
  }

  pop();

  // silver spoon
  push();
  translate(mouseX, mouseY);
  rotate(15); 
  
  stroke(210, 215, 225);     
  strokeWeight(12);
  line(0, 40, 0, 140);         

  noStroke();
  fill(225, 230, 240);
  ellipse(0, 0, 60, 80);

  noFill();          
  stroke(245, 250, 255); 
  strokeWeight(5);
  arc(0, 0, 45, 60, 0, 180); 

  noStroke();
  fill(255, 255, 255, 200);
  ellipse(0, -10, 30, 45);

  pop();          
}

function mousePressed() {
  chosenTitle = random(verbs);
}