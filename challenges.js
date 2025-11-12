import { PipeObstacle } from "./pipeObstacle.js";
import {Bird} from "./bird.js"
import { Star } from "./stars.js"

let canvas = document.getElementById("myCanvas");
let pencil = canvas.getContext("2d"); // This gives you the drawing context, like a pencil


let score = 0;

let stars = [

];
let starCount = 100
for (let starsAdded = 0; starsAdded < starCount; starsAdded++) {
    //random color for each star by setting color in star adding loop
    //this method fixed a bug where the stars flashed colors instead of keeping the first assigned color
    let randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    let loopStar = new Star(canvas, pencil, randomColor);
    stars.push(loopStar)
}

function gameLoop() {
    //erase the canvas
    pencil.clearRect(0, 0, canvas.width, canvas.height);
    pencil.fillStyle = 'black'; // Or '#000000'
    pencil.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < stars.length; i++) {
        //loop checks to see if star is out of bounds
        //stars who are recycle to random spot left of canvas to come back on screen
        stars[i].check();
        stars[i].move();
        stars[i].draw();
    }
    testPipe.move();
    testPipe.draw();

    bird.gravity();
    bird.draw()

    let wasHitTop = bird.isHitByTopPipe(testPipe);
    if (wasHitTop) {
        console.log("You're dead buddy.")
        score = 0
        window.location.reload();
    }
    let wasHitBottom = bird.isHitByBottomPipe(testPipe);
    if (wasHitBottom) {
        console.log("You're dead buddy.")
        score = 0
        window.location.reload();
    }
    let isOffScreen = bird.isOffScreen();
    if (isOffScreen) {
        console.log("You're dead buddy.")
        score = 0
        window.location.reload();
    }
    
}

setInterval(gameLoop, 40);



//score goes up every second
function raiseScore() {
    score += 1;
    let scoreElement = document.getElementById("scoreDisplay");
    scoreElement.innerHTML = "SCORE:" + score;
}
setInterval(raiseScore, 1000);

function detectClick() {
    bird.flap();
}
function detectKey(){
    bird.flap();
}

canvas.addEventListener("click", detectClick);
document.addEventListener("keypress", detectKey)

let testPipe = new PipeObstacle(canvas, pencil);
let bird = new Bird(canvas, pencil);

