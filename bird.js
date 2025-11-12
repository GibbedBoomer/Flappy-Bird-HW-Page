export class Bird {
    x = 50;
    y = 50;
    width = 50;
    height = 50;
    canvas;
    pencil;
    ySpeed = 1;
    maximumYSpeed = 20;

    flappyBird = document.getElementById("flappy_bird")

    constructor(canvas, pencil) {
        this.canvas = canvas;
        this.pencil = pencil;
    }


    draw() {
        this.pencil.fillStyle = 'black'; //set the fill color
        this.pencil.drawImage(
            this.flappyBird,
            this.x, 
            this.y, 
            this.width, 
            this.height

        )
    }
    
    flap(){
        console.log("Flapped!")
        this.ySpeed = -15

    }
    
    gravity(){
        this.y += this.ySpeed
        this.ySpeed += 2;

        if(this.ySpeed > this.maximumYSpeed) {
            this.ySpeed = this.maximumYSpeed
        }
        
    }

    isHitByTopPipe(pipeObstacle) {
        let isFarEnoughRightTop = this.x > pipeObstacle.topPipeTopLeft.x;
        let isLowEnoughTop = this.y > pipeObstacle.topPipeTopLeft.y;
        let isFarEnoughLeftTop = this.x < pipeObstacle.topPipeBottomRight.x;
        let isHighEnoughTop = this.y < pipeObstacle.topPipeBottomRight.y;

        if (isFarEnoughRightTop && isLowEnoughTop && isFarEnoughLeftTop && isHighEnoughTop)
            return true;
        return false;
    }
    
    isHitByBottomPipe(pipeObstacle) {
        let isFarEnoughRightBottom = this.x > pipeObstacle.bottomPipeTopLeft.x;
        let isLowEnoughBottom = this.y > pipeObstacle.bottomPipeTopLeft.y;
        let isFarEnoughLeftBottom = this.x < pipeObstacle.bottomPipeBottomRight.x;
        let isHighEnoughBottom = this.y < pipeObstacle.bottomPipeBottomRight.y;

        if (isFarEnoughRightBottom && isLowEnoughBottom && isFarEnoughLeftBottom && isHighEnoughBottom)
            return true;
        return false;
    }

    isOffScreen() {
        if (this.y > 650 || this.y < -50)
            return true;
        return false;
    }
 }
