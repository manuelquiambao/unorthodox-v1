// Universal attack variables
let attackSecs = 0.0; // attack timer
let enemySecs = 0.0;
let enemyFrames = 0.0;
let attackIndex = 0;
let inputCount = 0;
let isAttackRunning = false;
let isAttackEnded = true;
let isEnemyAttacking = false;
let currentDamage = 0;
let totalDamage = 0;
let timeLeft;
let endSecs = 0.0;

// Attack comparing variables
let alphabetArray = ['a', 'b', 'c', 'd', 'e', 'f',
  'g', 'h', 'i', 'j', 'k', 'l',
  'm', 'n', 'o', 'p', 'q', 'r',
  's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
let codeArray = ['', '', '', ''];
let inputArray = ['', '', '', ''];
let arrayLength;
let inputSuccessful = false;
let triggerFrameCount = 0;
let clickFrameCount = 0;
let perfectCount = 0;
let greatCount = 0;
let badCount = 0;
let comboCount = 0;

// Debug/testing variables
let bestResult = 0;
let worstResult = 0;
let attemptCount = 0;

// Output variables
let canvas;
let descName;
let descBlurb;
let descAttackName;
let descAttackBlurb;
let circleButton;
let timeOutput;
let timingOutput;
let timeResult;
let jitterValue;
let redValue;

// Wait screen variables
let isWaiting = false;
let hasAccepted = false;
let waitTime = 0.0;
let guideTitle = ["", "", ""];
let guideText = ["", "", ""];

//Player variables

let imgAngel;
let imgDevil;
let imgDeath;
let readyAngel;
let readyDevil;
let readyDeath;
let downAngel;
let downDevil;
let downDeath;
let hurtAngel;

let stabDevil;
let stabRand;
let stabDist = 0.1;

let palmAngel;
let palmDist = 0.1;

let cockDeath;
let fireDeath;
let missDeath;
let deathFrames;
let fireDist = 0.1;

let hover;

let staminaAngel = 0.0;
let staminaDevil = 0.0;
let staminaDeath = 0.0;

let stamina = [0.0, 0.0, 0.0];
let status = ["OK","OK","OK"];
// stamina[0] is devil's, [1] is angel's, [2] is death's.

let angelKo = false;
let devilKo = false;
let deathKo = false;

let players = [imgAngel, imgDevil, imgDeath];

// Attack instances
let attackDevil;
let attackAngel;
let attackDeath;
let attackArray;
let activeAttack;

let bossSecs;

// UI elements

let indicator;
let ammo;
let ammoplace;
let bgImage;
let bgImageV;
let bgWind;

// v2 variables: boss, turn, exhaustion
// Here's the ideas:
// The boss has 40,000 health, so it should take 13 player turns to kill. If the boss gets to 0 health, player wins and the battle has ended.
// Every turn takes 1 attack. Odd turns for player. Even turns for enemy.
// Each unit starts at 0.0% exhaustion. Every enemy attack adds to exhaustion. The higher a unit's exhaustion is, the more likely it is to be knocked out.
// Knocked out units take 2 turns to come back. If ALL units are knocked out, it's game over.

// Supplementary/design ideas:
// Main menu screen to start the game.
// GIFs for more visual interactivity in the game.
// Enhanced graphics for attacks.

let imgBoss;
let imgBossHurt;
let bossHurtFrames = 0;
let bossHealth;
let bossFullHealth;
let turn;
let nextTurn;
let battleStarted;
let battleOngoing;
let battleEnded;
let hasWon;
let resetButton;

class Attack {
  constructor(imageSrcPath, imageObject, readyObject, downObject, xPos, yPos, width, height, attackIndex, name, blurb) {
    this.element = null;
    this.image = null;
    this.character = {
      imageSrcPath,
      imageObject,
      readyObject,
      downObject,
      xPos: xPos - (width / 2), //converts to CENTER coordinates
      yPos: yPos - (height / 2),
      width,
      height
    };
    this.state = {
      attackSecs: 0.0, // attack timer
      attackIndex,
      inputCount: 0,
      isAttackRunning: false,
      isAttackEnded: true,
      endSecs: 0.0,
      isActive: false
    };
    this.description = {
      name,
      blurb
    };
    this.isDown = false;
  }

  adjust() {
    this.character.xPos = (windowWidth * (5 / 16)) - (this.character.width/2);
    this.character.yPos = (windowHeight * ((3+(2*(this.state.attackIndex-1)))/9)) - (this.character.height/2);
    this.element.position(this.character.xPos+this.character.width/4, this.character.yPos+this.character.height/4);
  }

  isActive() {
    return this.state.isActive;
  }

  deactivate() {
    this.state.isActive = false;
  }

  createElement() {
    let elem = createImg(this.character.imageSrcPath, "");
    elem.position(this.character.xPos, this.character.yPos);
    elem.size(this.character.width, this.character.height);
    elem.style('opacity',0.0);
    elem.mouseClicked(() => {
      this.state.isActive = true;
      this.start(this.state.attackIndex);
    });
    elem.mouseOver(() => {
      this.describe(this.description.name, this.description.blurb, this.state.attackIndex);
      hover = this.state.attackIndex;
    });
    this.element = elem;
  }

  start(attackIdx) {
    attackIndex = attackIdx;
    isWaiting = true;
  }

  render() {
    if (this.isDown){
      image(this.character.downObject, this.character.xPos, this.character.yPos+(4*sin(frameCount/20)), this.character.width, this.character.height+(4*sin(frameCount/20)));
    } else {
      if(hover == this.state.attackIndex) {
        image(this.character.readyObject, this.character.xPos, this.character.yPos+(3*sin(frameCount/5)), this.character.width, this.character.height-(3*sin(frameCount/5)));
        image(indicator, this.character.xPos+(this.character.width/2), this.character.yPos-50-(3*sin(frameCount/10)), 50, 50);
      }else{
        image(this.character.imageObject, this.character.xPos, this.character.yPos+(3*sin(frameCount/10)), this.character.width, this.character.height-(3*sin(frameCount/10)));
      }
    }
  }

  describe(namae, blurb, index) {
    descName = namae;
    descBlurb = blurb;
    descAttackName = guideTitle[index - 1];
    descAttackBlurb = guideText[index - 1];
  }

  hideImage() {
    this.element.hide();
  }

  showImage() {
    this.element.show();
  }

  isDuringAttack() {
    return isWaiting || isAttackRunning || !isAttackEnded;
  }

  knockDown(){
    this.isDown = true;
    status[this.state.attackIndex-1] = "KO";
  }

  recover(){
    this.isDown = false;
    status[this.state.attackIndex-1] = "OK";
  }

  listenForAttack() {
    console.log("default attack");
    return null;
  }

  draw() {
    this.render();
    if (this.isDuringAttack() || hasWon || isEnemyAttacking || this.isDown) {
      this.hideImage();
    }
    else {
      this.showImage();
    }
  }
}

class DevilAttack extends Attack {
  frame = 0;

  constructor(xPos, yPos, width, height) {
    super("p-devil.png", imgDevil, readyDevil, downDevil, xPos, yPos, width, height, 1, "DEVIL", "The power-hungry ruler of Hell. Chaotic, reckless, and impulsive.");
  }

  listenForAttack() {
    console.log("Devil attack");

    // NOTE only registers the initial press since keyIsDown continuously registers true each frame
    if (keyIsDown(32)) {
      DevilAttack.frame += 1;
      if (DevilAttack.frame == 1) {
        // put desired shit here
        stabRand = random(-1,1);
        stabDist = 0.1;
        bossHurtFrames = 15;
        if (inputCount < 60) {
          currentDamage = 100 - 1.5 * inputCount;
        } else {
          currentDamage = 10;
        }
        randomizeDamage();
        inputCount += 1;
        jitterValue = 20;
      }
    } else {
      DevilAttack.frame = 0;
    }
  }
}

class AngelAttack extends Attack {
  frame = 0;

  constructor(xPos, yPos, width, height) {
    super("p-angel.png", imgAngel, readyAngel, downAngel, xPos, yPos, width, height, 2, "ANGEL", "God's most trusted knight. Meticulous and methodical.");
  }

  listenForAttack() {
    console.log("Angel attack");

    if (keyIsPressed) {
      if (keyCode >= 65 && keyCode <= 90) {
        AngelAttack.frame += 1;
        if (AngelAttack.frame == 1) {
          if (inputCount < arrayLength) {
            inputArray[inputCount] = key;
            reviewAttempt();
            inputCount += 1;
            redValue = 255;
            if (inputCount == arrayLength) {
              isAttackRunning = false;
              timeLeft = attackSecs;
              reviewAttempt();
              attackSecs = 0.0;
            }
          }
        }
      }
    } else {
      AngelAttack.frame = 0;
    }
  }
}

class DeathAttack extends Attack {
  constructor(xPos, yPos, width, height) {
    super("p-death.png", imgDeath, readyDeath, downDeath, xPos, yPos, width, height, 3, "DEATH", "The inevitable end of mortals. Precise and beats to their own rhythm.");
  }

  listenForAttack() {
    console.log("Death attack");

    if (mouseIsPressed) {
      DeathAttack.frame += 1;
      if (DeathAttack.frame == 1) {
        inputCount += 1;
        reviewAttempt();
        clickFrameCount = 0;

        let rand = random(50, 60);
        rand = floor(rand);
        triggerFrameCount = rand;
      }
    } else {
      DeathAttack.frame = 0;
    }
  }
}

function getActiveAttack(attacks) {
  return attacks.filter(attackInstance => attackInstance.isActive())[0];
}

function preload() {
  console.log("preload");
  imgDevil = loadImage('assets/p-devil.png');
  imgAngel = loadImage('assets/p-angel.png');
  imgDeath = loadImage('assets/p-death.png');
  readyDevil = loadImage('assets/pready-devil.png');
  readyAngel = loadImage('assets/pready-angel.png');
  readyDeath = loadImage('assets/pready-death.png');
  downDevil = loadImage('assets/pdown-devil.png');
  downAngel = loadImage('assets/pdown-angel.png');
  downDeath = loadImage('assets/pdown-death.png');
  hurtAngel = loadImage('assets/phurt-angel.png');

  stabDevil = loadImage('assets/patk-devil.png');
  palmAngel = loadImage('assets/patk-angel.png');
  cockDeath = loadImage('assets/pready-death2.png');
  fireDeath = loadImage('assets/patk-death.png');
  missDeath = loadImage('assets/pmiss-death.png');

  imgBoss = loadImage('assets/e-heretic.png');
  imgBossHurt = loadImage('assets/ehurt-heretic.png');

  ammo = loadImage('assets/ui-ammo.png');
  ammoplace = loadImage('assets/ui-ammoplace.png');
  indicator = loadImage('assets/ui-indicator.png');
  bgImage = loadImage('assets/bg-midground.png');
  bgWind = loadImage('assets/bg-background.png');
  bgImageV = loadImage('assets/background-victory.png');
}

function setup() {
  console.log("setup");
  canvas = createCanvas(windowWidth, windowHeight);
  attackIndex = 1;
  guideTitle = [
    "SUCCESSIVE STAB",
    "CODED MANTRA",
    "LOCK AND LOAD"
  ];
  guideText = [
    "Press the spacebar as many times as you can within 5 seconds. The more times you press, the more times Devil attacks!",
    "There will be a key sequence 8 letters long. Type in that specific sequence to unleash a powerful attack.",
    "Click the mouse when the skull hits the trigger. The more precise you are with your presses, the stronger your attack is."
  ];
  arrayLength = 8;
  for (let i = 0; i < arrayLength; i++) {
    codeArray.push('');
    inputArray.push('');
  }
  attackDevil = new DevilAttack(windowWidth * (5 / 16), 3 * windowHeight / 9, 200, 200);
  attackAngel = new AngelAttack(windowWidth * (5 / 16), 5 * windowHeight / 9, 200, 200);
  attackDeath = new DeathAttack(windowWidth * (5 / 16), 7 * windowHeight / 9, 200, 200);
  attackArray = [attackDevil, attackAngel, attackDeath];
  attackArray.forEach(attack => {
    attack.createElement();
  });

  resetButton = createButton("Reset");
  resetButton.position(windowWidth / 2, windowHeight * (12 / 16));
  resetButton.mouseClicked(resetFight);

  resetFight();
}

function resetFight() {
  hasWon = false;
  bossHealth = 25000;
  bossFullHealth = 25000;
  turn = 1;
  stamina = [0.0, 0.0, 0.0];
  status = ["OK","OK","OK"];
  isEnemyAttacking = false;
}
function draw() {
  background(220);

  if (!hasWon) {
    push();
    imageMode(CENTER);
    translate(windowWidth/2,windowHeight*7/8);
    rotate((PI/2048)*frameCount)
    image(bgWind, 0, 0);
    pop();
    push();
    imageMode(CENTER);
    image(bgImage, windowWidth / 2, windowHeight / 2);
    pop();
    resetButton.hide();
    // processing per frame
    if (attackSecs > 0.0) {
      attackSecs -= 1 / frameRate();
      if (attackIndex == 3) {
        clickFrameCount += 1;
      }
      isAttackRunning = true;
      isAttackEnded = false;

      // 
      activeAttack = getActiveAttack(attackArray);
      activeAttack.listenForAttack();

    } else {
      attackSecs = 0.0;
      isAttackRunning = false;

      if (attackIndex == 2) {
        reviewAttempt();
      }

      if (inputCount > bestResult) {
        bestResult = inputCount;
      }
      if (inputCount < worstResult || worstResult == 0) {
        worstResult = inputCount;
      }
    }

    if (bossHealth <= 0) {
      bossHealth = 0;
      // victory screen
      hasWon = true;
    }

    if (enemyFrames > 0) {
      enemyFrames -= 1;
      isEnemyAttacking = true;
    } else {
      enemyFrames = 0
      isEnemyAttacking = false;
    }

    if (turn % 2 == 0 && turn > 0 && bossHealth > 0 && isEnemyAttacking) {
      let ko_units = [];
      for (let i = 0; i <= 2; i++){
        if (status[i] == "KO") {
          ko_units.push(i);
        }
      }
      console.log(ko_units);
      let atk_b = ceil(random(0, 2));
      if (atk_b == 1) {
        let damage = 20 + random(0, 2);
        damage = round(damage, 1);
        let target = floor(random(0, 3));
        while (compare(target,ko_units)){
          target = floor(random(0, 3));
        }
        stamina[target] += damage;
      } else {
        let damage = 8 + random(0, 2);
        damage = round(damage, 1);
        for (let i = 0; i <= 2; i++) {
          if (status[i] != "KO"){
            stamina[i] += damage;
          }
        }
      }
      stamina.forEach(checkIfDown);
      

      // insert boss attack logic
      turn++;
    }

    //output
    //debugOutput(); // uncomment if wanting to get raw data
      image(imgBoss, windowWidth * (3 / 4) - 300, windowHeight * (1 / 2) - 300, 600, 600);

      push();
      rectMode(CORNER);
      push();
      strokeWeight(2);
      stroke(128,128,0);
      fill(90,90,0);
      rect(windowWidth*10/16,windowHeight * (1 / 2) - 300,400,15)
      pop();
      noStroke();
      if(bossHealth >= bossFullHealth/2){
        fill(255-(255*((bossHealth-bossFullHealth/2)/bossFullHealth/2)),255,0);
      }else{
        fill(255,255*(bossHealth/bossFullHealth),0);
      }
      rect(windowWidth*10/16,windowHeight * (1 / 2) - 300,400*(bossHealth/bossFullHealth),15)
      pop();
    //welcomeBetaTester();

    attackDisplay();

    /* push();
    imageMode(CENTER);
      for(let i = 0; i <= 2; i++){
      image(players[i],(i+1)*windowWidth/4,windowHeight/2);
    } 
    image(imgDevil,windowWidth/4,windowHeight/2);
    pop(); */
    attackDevil.draw();
    attackAngel.draw();
    attackDeath.draw();

    drawWaitScreen();

    if (!isAttackEnded) {
      drawAttackScreen();
      if (!isAttackRunning) {
        endSecs -= 1 / frameRate();
        writeAnalysis();
        if (endSecs <= 0.0) {
          endSecs = 0.0;
          turn++;
          bossHealth -= totalDamage;
          enemyFrames = 1;
          isEnemyAttacking = true;
          isAttackEnded = true;
          //
          activeAttack = getActiveAttack(attackArray);
          activeAttack.deactivate();
        }
      }
      else {
        endSecs = 3.0;
      }

    }
  } else {
    push();
    imageMode(CENTER);
    image(bgImageV, windowWidth / 2, windowHeight / 2);
    pop();
    textObject({
      color: 'white', size: 64, align: CENTER,
      content: "Congratulations!",
      xpos: windowWidth / 2, ypos: windowHeight / 12
    });
    textObject({
      color: 'white', size: 48, align: CENTER,
      content: "You defeated the Heretic in " + turn + " turns!",
      xpos: windowWidth / 2, ypos: windowHeight / 3
    });
    pop();
    attackDevil.hideImage();
    attackAngel.hideImage();
    attackDeath.hideImage();
    resetButton.show();
  }
}

function compare(item,array){
  for (let i = 0; i < array.length; i++){
    if(item == array[i]){
      return true;
    } else {
      return false;
    }
  }
}
function checkIfDown(item, index) {
  if (status[index] == "OK") {
    if (item >= 100) {
      console.log("Someone is getting prone.");
      let rand = random(0,100)
      if (rand < item-100) {
        console.log("Someone got knocked down!")
        attackArray[index].knockDown();
      }
    }
  } else {
    stamina[index] -= 60;
      if (stamina[index] <= 0) {
        stamina[index] = 0.0;
        attackArray[index].recover();
  }
}
}
function testClick(index) {
  console.log('Image was clicked!');
  console.log(index);
}

// function playerClicked() {
//   attackIndex = 1;
//   isWaiting = true;
// }
function attackDisplay() {
  let rectOutMargin = windowHeight / 20;
  let rectLeft = rectOutMargin;
  let rectTop = rectOutMargin;
  let rectWidth = windowWidth / 4 - rectOutMargin;
  let rectLength = windowHeight - (2 * rectOutMargin);

  push();
  fill('rgba(0,0,0,0.41)');
  noStroke();
  rect(rectLeft, rectTop, rectWidth, rectLength);
  pop();

  let rectCenter = rectLeft + rectWidth / 2;
  let rectInMargin = rectWidth / 20;
  let rectInLine = rectLength / 32;

  let party = ["DEVIL", "ANGEL", "DEATH"];
  let partyStamina = stamina;

  textObject({
    color: 'white', size: 28, align: LEFT,
    content: "TURN " + turn, xpos: rectLeft + rectInMargin, ypos: rectTop + 1 * rectInLine,
    xsize: rectWidth - 2 * rectInMargin
  });
  textObject({
    color: 'white', size: 18, align: LEFT,
    content: "Exhaustion", xpos: rectCenter, ypos: rectTop + 2 * rectInLine,
    xsize: rectWidth - 2 * rectInMargin
  });
  for (let i = 0; i <= 2; i++) {
    textObject({
      color: 'white', size: 18, align: LEFT,
      content: party[i], xpos: rectLeft + rectInMargin, ypos: rectTop + (4 + (2 * i)) * rectInLine,
      xsize: rectWidth - 2 * rectInMargin
    });
    textObject({
      color: 'white', size: 24, align: LEFT,
      content: round(partyStamina[i],1), xpos: rectCenter, ypos: rectTop + (4 + (2 * i)) * rectInLine,
      xsize: rectWidth - 2 * rectInMargin
    });
  }
  textObject({
    color: 'white', size: 18, align: LEFT,
    content: "Boss Health: " + bossHealth, xpos: rectLeft + rectInMargin, ypos: rectTop + 12 * rectInLine,
    xsize: rectWidth - 2 * rectInMargin
  });
  if (descName != undefined && descName != null) {
    textObject({
      color: 'white', size: 20, align: CENTER,
      content: descName, xpos: rectLeft + rectInMargin, ypos: rectTop + 24 * rectInLine,
      xsize: rectWidth - 2 * rectInMargin
    });
    textObject({
      color: 'white', size: 14, align: CENTER,
      content: descBlurb, xpos: rectLeft + rectInMargin, ypos: rectTop + 25 * rectInLine,
      xsize: rectWidth - 2 * rectInMargin
    });
    textObject({
      color: 'white', size: 20, align: LEFT,
      content: "Attack: " + descAttackName, xpos: rectLeft + rectInMargin, ypos: rectTop + 27 * rectInLine,
      xsize: rectWidth - 2 * rectInMargin
    });
    textObject({
      color: 'white', size: 14, align: LEFT,
      content: "Description: " + descAttackBlurb, xpos: rectLeft + rectInMargin, ypos: rectTop + 28 * rectInLine,
      xsize: rectWidth - 2 * rectInMargin
    });
  }
}

function welcomeBetaTester() {

  let rectOutMargin = windowHeight / 12;
  let rectLeft = windowWidth / 2;
  let rectTop = rectOutMargin;
  let rectWidth = windowWidth / 2 - rectOutMargin;
  let rectLength = windowHeight - (2 * rectOutMargin);

  push();
  fill('rgba(0,0,0,0.41)');
  noStroke();
  rect(rectLeft, rectTop, rectWidth, rectLength);
  pop();

  let rectCenter = rectLeft + rectWidth / 2;
  let rectInMargin = rectWidth / 16;
  let rectInLine = rectLength / 32;

  push();
  textObject({
    color: 'white', size: 32, align: CENTER,
    content: "Welcome to Unorthodox Demo!",
    xpos: rectCenter, ypos: rectTop + 3 * rectInLine
  });
  textObject({
    color: 'white', size: 18, align: LEFT,
    content: "This is a beta build focused on playtesting game inputs.\n" +
      "Game inputs can be accessed by clicking on the respective character.\n" +
      "Hover over the character to get their description beforehand.\n",
    xpos: rectLeft + rectInMargin, ypos: rectTop + 5 * rectInLine
  });
  textObject({
    color: 'white', size: 18, align: LEFT,
    content: "The big idea of the final project is an RPG-style boss battle where Angel, \n" +
      "Devil, and Death fight together against eldritch forces. Each of them has \n" +
      "a distinct personality and an attack style to go with it, which is why they\n" +
      "have different types of inputs.\n",
    xpos: rectLeft + rectInMargin, ypos: rectTop + 10 * rectInLine
  });
  pop();

  if (descName != undefined && descName != null) {
    push();
    textObject({
      color: 'white', size: 32, align: CENTER,
      content: descName, xpos: rectCenter, ypos: rectTop + 18 * rectInLine
    });
    textObject({
      color: 'white', size: 18, align: CENTER,
      content: descBlurb, xpos: rectCenter, ypos: rectTop + 19 * rectInLine
    });
    textObject({
      color: 'white', size: 24, align: LEFT,
      content: "Attack: " + descAttackName, xpos: rectLeft + rectInMargin, ypos: rectTop + 21 * rectInLine,
      xsize: rectWidth - 2 * rectInMargin
    });
    textObject({
      color: 'white', size: 18, align: LEFT,
      content: "Description: " + descAttackBlurb, xpos: rectLeft + rectInMargin, ypos: rectTop + 22 * rectInLine,
      xsize: rectWidth - 2 * rectInMargin
    });
  }
}

function textObject(textConfig) {
  fill(textConfig["color"] || 'black');
  textSize(textConfig["size"] || 12);
  textAlign(textConfig["align"] || LEFT);
  text(textConfig["content"], textConfig["xpos"], textConfig["ypos"], textConfig["xsize" || windowWidth]);
}
function drawWaitScreen() {
  let call = attackIndex - 1;
  if (isWaiting) {
    push();
    fill('rgba(0,0,0,0.41)');
    rect(0, 0, windowWidth, windowHeight);
    pop();

    if (!hasAccepted) {
      waitTime = 0.5;
      textObject({
        color: 'white',
        size: 32,
        align: CENTER,
        content: guideTitle[call],
        xpos: windowWidth / 2,
        ypos: 50
      });
      push();
      fill('white');
      textAlign(CENTER);
      // push();
      //textSize(32);
      //text(guideTitle[call], windowWidth/2, 50);
      // pop();

      push();
      textSize(32);
      rectMode(CENTER);
      text(guideText[call], windowWidth / 2, windowHeight*3/4, windowWidth*(7/8), windowHeight*(7/8));
      pop();

      push();
      textSize(20);
      let gradient = 128*sin(frameCount/5)+128;
      fill(gradient);
      text("Press any key to continue.", windowWidth / 2, windowHeight * 3 / 4);
      pop();
      pop();
    }
    else {
      push();
      fill('white');
      textAlign(CENTER);
      textSize(32);
      text("Get ready!", windowWidth / 2, 50);
      pop();
      let waitOutput = round(waitTime, 2);
      push();
      textSize(64);
      textAlign(CENTER);
      if (waitOutput > 2.0) {
        fill('red');
      } else {
        if (waitOutput > 1.0) {
          fill('orange');
        } else {
          fill('green');
        }
      }
      text(waitOutput, windowWidth / 2, windowHeight / 2);
      pop();
      waitTime -= 1 / frameRate();
      if (waitTime < 0.0) {
        //Beginning a new attempt
        setupAttempt();
        //Resetting data
        resetAttempt();
        isWaiting = false;
        hasAccepted = false;
      }
    }
  }

}

function jitter() {
  let offset = random(-1, 1);
  offset *= jitterValue;
  if (jitterValue >= 0) {
    jitterValue -= 0.5;
  }
  else {
    jitterValue = 0;
    offset = 0;
  }
  return offset;
}

function glow() {
  let glow = redValue;
  if (redValue > 0) {
    redValue -= 15;
  } else {
    redValue = 0;
  }
  return glow;

}
function drawAttackScreen() {
  push();
  fill('rgba(0,0,0,0.41)');
  rect(0, 0, windowWidth, windowHeight);
  pop();

  push();
  let countdown;
  countdown = round(attackSecs, 1);
  fill('white');
  textSize(24);
  textStyle(BOLD);
  text("Time: ", 40, 50);
  textSize(64);
  text(countdown, 40, 100);
  pop();

  push();
  fill('white');
  textSize(24);
  textStyle(BOLD);
  textAlign(LEFT);
  text("Last damage dealt: ", 40, 150);
  textSize(64);
  text(currentDamage, 40, 200);
  textSize(24);
  text("Total damage dealt: ", 40, 250);
  textSize(64);
  text(totalDamage, 40, 300);
  pop();
  if (attackIndex == 1) {
    push();
    fill('white');
    textAlign(CENTER);
    textSize(24);
    text("Tap your spacebar!", windowWidth / 2, 50);
    pop();

    let howRed = inputCount * 5;
    if (howRed > 255) {
      howRed = 255;
    }

    push();
    if(bossHurtFrames > 0){
      image(imgBossHurt, windowWidth * (3 / 4) - 300+random(bossHurtFrames*-1,bossHurtFrames), windowHeight * (1 / 2) - 300+random(bossHurtFrames*-1,bossHurtFrames), 600, 600);
      bossHurtFrames -= 1;
    }else{
      bossHurtFrames = 0;
      image(imgBoss, windowWidth * (3 / 4) - 300, windowHeight * (1 / 2) - 300, 600, 600);
    }
    pop();
      
    push();
      imageMode(CENTER);
      if(inputCount > 0){
        push();
        translate(windowWidth*(10/16),windowHeight/2);
        rotate(stabRand);
        image(stabDevil,(1/stabDist)*-60,0,300,200)
        stabDist += 1;
        pop();
      }else{
        image(readyDevil,windowWidth*(6/16),windowHeight/2+(3*sin(frameCount/5)),250,250-(3*sin(frameCount/5)));
      }

   pop();

    if (inputCount > 0) {
      push();
      fill(255, 255 - howRed, 255 - howRed);
      textAlign(CENTER);
      textSize(64);
      textStyle(BOLD);
      text(inputCount, windowWidth / 4 + jitter(), windowHeight / 2 + jitter());
      text("- HIT COMBO!", windowWidth / 4 + 270 + (jitter() * 0.1), windowHeight / 2 + (jitter() * 0.1));
      pop();
    }
  } else {
    if (attackIndex == 2) {
      push();
      fill('white');
      textAlign(CENTER);
      push();
      textSize(24);
      text("Type the correct sequence!", windowWidth / 2, 50);
      pop();

      push();
    if(bossHurtFrames > 0){
      image(imgBossHurt, windowWidth * (3 / 4) - 300+random(bossHurtFrames*-1,bossHurtFrames), windowHeight * (1 / 2) - 300+random(bossHurtFrames*-1,bossHurtFrames), 600, 600);
      bossHurtFrames -= 1;
    }else{
      bossHurtFrames = 0;
      image(imgBoss, windowWidth * (3 / 4) - 300, windowHeight * (1 / 2) - 300, 600, 600);
    }
    pop();

    push();
    imageMode(CENTER);
    if(inputSuccessful){
      if(isAttackRunning){
        image(readyAngel,windowWidth*(4/16),windowHeight/2+(3*sin(frameCount/20)),200,200-(3*sin(frameCount/20)));
      }else{
        image(palmAngel,windowWidth*(4/16)-(1/palmDist),windowHeight/2+(2*sin(frameCount/20)),225,225-(2*sin(frameCount/20)));
        palmDist += 1;
      }
    }else{
      image(hurtAngel,windowWidth*(4/16),windowHeight/2,200,200);
    }
    pop();

      push();
      fill('white');
      stroke('black');
      strokeWeight(3);
      rectMode(CENTER);
      rect(windowWidth / 2, windowHeight / 2 - 80 + 5 * sin(frameCount / 20), windowWidth / 3, windowHeight / 12);
      pop();

      push();
      fill(50);
      textSize(32);
      textStyle(BOLDITALIC);
      let codeOutput = "";
      for (let i = 0; i < arrayLength; i++) {
        codeOutput += codeArray[i];
        if (i < arrayLength - 1) {
          codeOutput += ", ";
        }
      }
      text(
        codeOutput, windowWidth / 2, windowHeight / 2 - 70);
      pop();

      push();
      textSize(32);
      textStyle(BOLDITALIC);
      stroke(0);
      strokeWeight(2);
      if (inputSuccessful) {
        fill(glow(), 255, 255);
      } else {
        fill('red');
      }
      let inputOutput = "";
      for (let i = 0; i < arrayLength; i++) {
        if (inputArray[i] != '') {
          inputOutput += inputArray[i];
          if (i < inputCount - 1) {
            inputOutput += ", ";
          }
        }
      }
      text(
        inputOutput, windowWidth / 2, windowHeight / 2 + 70);
      pop();
      pop();
    } else {
      if (attackIndex == 3) {
        push();
    if(bossHurtFrames > 0){
      image(imgBossHurt, windowWidth * (3 / 4) - 300+random(bossHurtFrames*-1,bossHurtFrames), windowHeight * (1 / 2) - 300+random(bossHurtFrames*-1,bossHurtFrames), 600, 600);
      bossHurtFrames -= 1;
    }else{
      bossHurtFrames = 0;
      image(imgBoss, windowWidth * (3 / 4) - 300, windowHeight * (1 / 2) - 300, 600, 600);
    }
    
    push();
    imageMode(CENTER);
    if (deathFrames > 0){
      if(deathFrames > 10){
        if(timeResult != "Bad..."){
          image(fireDeath,windowWidth*(5.5/16)-((1/(fireDist*0.25))), windowHeight/2,200,200)
        }else{
          image(missDeath,windowWidth*(5.5/16), windowHeight / 2,200,200)
        }
      }else{
        image(cockDeath,windowWidth*(5.5/16), windowHeight / 2,200,200)
      }
      deathFrames -= 1;
      fireDist += 0.25;
    }else{
      deathFrames = 0;
      image(readyDeath,windowWidth*(5.5/16), windowHeight / 2,200,200)
    }
    pop();
    pop();

        push();
        fill('white');
        textAlign(CENTER);
        textSize(24);
        text("Time your mouse clicks!", windowWidth / 2, 50);
        pop();

        push();
        imageMode(CENTER);
        image(ammoplace,windowWidth*(6/16), windowHeight / 2, 100,100);
        pop();

        push();
        fill('white');
        stroke('green');
        strokeWeight(4);
        imageMode(CENTER);
        let inGap = triggerFrameCount - clickFrameCount;
        // circle(windowWidth*(6/16) + (inGap * 6), windowHeight / 2, 50);
        image(ammo,windowWidth*(6/16) + (inGap * 6), windowHeight / 2,140,50);
        pop();

        if (inputCount > 0 && comboCount > 0) {
          push();
          fill('rgb(255,255,255)');
          textAlign(CENTER);
          textSize(64);
          text(comboCount + " - HIT COMBO!", windowWidth / 2, windowHeight / 6);
          // text(inputCount, 3 * windowWidth / 4, windowHeight / 2);
          pop();
        }

        push();
        fill('rgb(255,255,255)');
        textAlign(CENTER);
        textSize(64);
        text(timeResult, windowWidth / 2, windowHeight / 4);
        pop();


      }
    }
  }
}

function writeAnalysis() {
  push();
  fill('white');
  textAlign(LEFT);
  textSize(18);
  if (attackIndex == 1) {
    text(
      "Input count: " + inputCount + "\n",
      50, windowHeight - 100);
  } else {
    if (attackIndex == 2) {
      let seqObs = 0;
      for (let i = 0; i < arrayLength; i++) {
        if (codeArray[i] == inputArray[i]) {
          seqObs += 100 / arrayLength;
        }
      }

      push();
      if (inputSuccessful) {
        textAlign(CENTER);
        textSize(48);
        text("Success!", windowWidth / 2, 200);
      } else {
        textAlign(CENTER);
        textSize(48);
        text("Failure...", windowWidth / 2, 200);
      }
      textAlign(CENTER);
      textSize(20);
      text("Accuracy: " + seqObs + "%", windowWidth / 2, 250);
      pop();
    } else {
      if (attackIndex == 3) {
        push();
        textSize(20);
        /* text(
          "Input count: " + inputCount + "\n",
          50, windowHeight - 100); */
        text(
          "Perfects: " + perfectCount + "\n" +
          "Greats: " + greatCount + "\n" +
          "Bads: " + badCount + "\n",
          50, 70);
        pop();
      }
    }
  }
  pop();
}

function debugOutput() {
  timeOutput = round(attackSecs, 2);
  let content;
  if (attackIndex == 1) {
    content = "Press the spacebar as many times as you can.\n" +
      "Press SHIFT to start test.\n" +
      "Attack timer: " + timeOutput + "\n" +
      "Is an attack running?: " + isAttackRunning + "\n" +
      "Input count: " + inputCount + "\n" +
      "Attempts: " + attemptCount + "\n" +
      "High score: " + bestResult + "\n" +
      "Active attack: " + activeAttack?.constructor?.name + "\n" +
      "isActive state: " + activeAttack?.state?.isActive + "\n" +
      "Low score: " + worstResult;
  } else
    if (attackIndex == 2) {
      let code = "";
      let input = "";
      for (let i = 0; i < arrayLength; i++) {
        code += codeArray[i] + ", ";
        input += inputArray[i] + ", ";
      }
      content = "Type the correct letter sequence before time runs out.\n" +
        "Press SHIFT to start test.\n" +
        "Attack timer: " + timeOutput + "\n" +
        "Is an attack running?: " + isAttackRunning + "\n" +
        "Input count: " + inputCount + "\n" +
        "Attempts: " + attemptCount + "\n" +
        "Sequence:" + code + "\n" +
        "Input results:" + input + "\n" +
        "Active attack: " + activeAttack?.constructor?.name + "\n" +
        "isActive state: " + activeAttack?.state?.isActive + "\n" +
        "Attempt successful: " + inputSuccessful;
    } else
      if (attackIndex == 3) {
        content = "Time your mouse clicks with the circle. Click when it turns green.\n" +
          "Press SHIFT to start test.\n" +
          "Attack timer: " + timeOutput + "\n" +
          "Is an attack running?: " + isAttackRunning + "\n" +
          "Input count: " + inputCount + "\n" +
          "Attempts: " + attemptCount + "\n" +
          "Last input:" + timingOutput + "\n" +
          "Active attack: " + activeAttack?.constructor?.name + "\n" +
          "isActive state: " + activeAttack?.state?.isActive + "\n" +
          "Time for trigger to start:" + triggerFrameCount + "\n" +
          "Time after last input:" + clickFrameCount + "\n";
      }
  textObject({
    color: 'white',
    content: content,
    xpos: 20,
    ypos: 20
  });

  let prevIndex = attackIndex - 1;
  if (prevIndex <= 0) {
    prevIndex = 3;
  }
  let nextIndex = attackIndex + 1;
  if (nextIndex > 3) {
    nextIndex = 1;
  }

  textObject({
    content: "Press the left and right arrow keys to switch attacks to test.\n" +
      "Press LEFT for Attack " + prevIndex + ". \n" +
      "Press RIGHT for Attack " + nextIndex + ". \n",
    xpos: 20,
    ypos: 180
  });
}

// NOTE: keyPressed's functions for debugging can still be useful for quick attack testing without sprites.

function keyPressed() {

  if (isWaiting) {
    hasAccepted = true;
  }

  /*
  if (isAttackRunning) // commands to get if attack is running
  {
    if (attackIndex == 1) {
      // if (keyCode === 32) {
      //   inputCount += 1;
      // }
    } else
      if (attackIndex == 2) {
        if (keyCode >= 65 && keyCode <= 90) {
          //   if (inputCount < 4) {
          //     inputArray[inputCount] = key;
          //     reviewAttempt();
          //     inputCount += 1;
          //     if (inputCount >= 4) {
          //       isAttackRunning = false;
          //       attackSecs = 0.0;
          //     }
          //   }
        }
      }
  }
  else   // commands to get if attacks are not running
  {
    if (!isWaiting) {
      // if (keyCode === SHIFT) {
      //   //Beginning a new attempt
      //   //setupAttempt();
      //   //Resetting data
      //   //resetAttempt();
      //   isWaiting = true;
      // }

      // if (keyCode === LEFT_ARROW) {
      //   attackIndex -= 1;
      //   if (attackIndex <= 0) {
      //     attackIndex = 3;
      //   }
      //   attemptCount = 0;
      // }

      // if (keyCode === RIGHT_ARROW) {
      //   attackIndex += 1;
      //   if (attackIndex > 3) {
      //     attackIndex = 1;
      //   }
      //   attemptCount = 0;
      // }
    }
    else {
      hasAccepted = true;
    }
  }
    */

}

/* function mouseClicked() {
  if (isAttackRunning) {
    if (attackIndex == 3) {
      // inputCount += 1;
      // reviewAttempt();
      // clickFrameCount = 0;

      // let rand = random(30, 45);
      // rand = floor(rand);
      // triggerFrameCount = rand;
    }
  }
} */

function setupAttempt() {
  attemptCount += 1;
  if(attackIndex == 3){
    attackSecs = 7.0;
  } else {
    attackSecs = 5.0;
  }

  if (attackIndex == 2) {
    for (let i = 0; i < arrayLength; i++) {
      let rand = random(0, 26);
      rand = floor(rand);
      codeArray[i] = alphabetArray[rand];
    }
    if (attackIndex == 3) {
      newNote();
    }
  }
}

function resetAttempt() {
  currentDamage = 0;
  totalDamage = 0;
  inputSuccessful = true;
  inputArray = [];
  for (let i = 0; i < arrayLength; i++) {
    inputArray.push('');
  }
  inputCount = 0;
  if (attackIndex == 3) {
    newNote();
  }

  clickFrameCount = 0;
  perfectCount = 0;
  greatCount = 0;
  badCount = 0;
  comboCount = 0;

  timingOutput = "Testing...";
  timeResult = "";
  bossHurtFrames = 0;
}

function newNote() {
  let rand2 = random(50, 60);
  rand2 = floor(rand2);
  triggerFrameCount = rand2;
}
function reviewAttempt() {
  if (attackIndex == 2) {
    inputSuccessful = true;
    if (isAttackRunning) {
      for (let i = 0; i <= inputCount; i++) {
        if (inputArray[i] != codeArray[i]) {
          inputSuccessful = false;
          isAttackRunning = false;
          attackSecs = 0.0;
        }
      }
    } else {
      let correct = 0;
      for (let i = 0; i < arrayLength; i++) {
        if (inputArray[i] != codeArray[i]) {
          inputSuccessful = false;
        } else {
          correct += 1;
        }
      }
      if (currentDamage == 0) {
        if (inputSuccessful) {
          bossHurtFrames = 45;
          currentDamage = 375 * correct * (1.0 + random(-0.2, 0.2));
          currentDamage *= 1.0 + (timeLeft / 10);
          currentDamage = floor(currentDamage);
        } else {
          currentDamage = floor(150 * correct * (1.0 + random(-0.2, 0.2)));
        }
      }
      totalDamage = currentDamage;
    }
    /* if (!isAttackRunning && inputCount != arrayLength) {
      inputSuccessful = false;
    } */
  } else
    if (attackIndex == 3) {
      let gap = abs(triggerFrameCount - clickFrameCount);
      deathFrames = 30;
      fireDist = 0.1;
      if (gap < 3) {
        currentDamage = 600 - gap * 75;
        perfectCount += 1;
        comboCount += 1;
        bossHurtFrames = 30;
        timingOutput += "Perfect!, ";
        timeResult = "Perfect!";
      } else if (gap < 6) {
        currentDamage = 400 - (gap - 3) * 25;
        greatCount += 1;
        comboCount += 1;
        bossHurtFrames = 20;
        timingOutput += "Great!, ";
        timeResult = "Great!";
      } else {
        currentDamage = 100 - gap * 5;
        if (currentDamage <= 0) {
          currentDamage = 0;
        }
        badCount += 1;
        comboCount = 0;
        timingOutput += "Bad..., ";
        timeResult = "Bad...";
      }
      randomizeDamage();
    }
}

function randomizeDamage() {
  currentDamage *= 1 + (random(-0.2, 0.2));
  currentDamage = floor(currentDamage);
  totalDamage += currentDamage;
}

function windowResized() {
  canvas = resizeCanvas(windowWidth, windowHeight);
  attackDevil.adjust();
  attackAngel.adjust();
  attackDeath.adjust();
}