export class Star{
    x = 50;
    y = 50;
    pencil;

    constructor(canvas, pencil, randomColor) {
        this.pencil = pencil;
        this.canvas = canvas;
        this.randomColor = randomColor
        this.x = Math.random() * this.canvas.width;
        this.y = Math.random() * this.canvas.height;
    }

    draw(){
        this.pencil.beginPath();
        this.pencil.arc(this.x, this.y, 5, 0, 180);
        this.pencil.fillStyle = this.randomColor;
        this.pencil.fill();
        this.pencil.closePath();
    }

    check(){
        //recycle stars/restart star
        if (this.x > 610){
            this.x = -10;
            this.y = Math.random() * this.canvas.height;
        }
    }

    move(){
        this.x += .5;
    }
}