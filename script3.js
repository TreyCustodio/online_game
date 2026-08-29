const canvas = document.getElementById('canvas3');
const ctx = canvas.getContext('2d');
CANVAS_WIDTH = canvas.width = 500;
CANVAS_HEIGHT = canvas.height = 1000;
const nEnemies = 10;
const enemies = []

// JavaScript Object
// enemy1 = {
//     x: 0,
//     y: 0,
//     width: 200,
//     height: 200,
// }


// JavaScript Class
class Enemy {
    constructor(speed, random){

        if (!random) {
            // Default values
            this.x = 10;
            this.y = 50;
        }
        else {
            // Random values
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
        }
        
        this.width = 100;
        this.height = 100;
        this.speed = speed
    }

    update(){
        // Update the Position
        this.x = this.x + this.speed;
        this.y = this.y + this.speed;

        // Loop back
        if (this.x >= CANVAS_WIDTH){
            this.x = 0;
        }

        if (this.y >= CANVAS_HEIGHT){
            this.y = 0;
        }
    }

    draw(){
        ctx.strokeRect(this.x, this.y, this.width, this.height);
    }
}


// Instantiate the enemies
for (let i = 0; i < nEnemies; i++) {
    let randBool = false;
    let n = Math.random();
    if (n <= 0.5) randBool = true;

    enemies.push(new Enemy(i, randBool));
}


// Animation Routine
function animate(){
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    enemies.forEach(enemy => {
        enemy.update();
        enemy.draw();
    })
    requestAnimationFrame(animate);
}
animate();