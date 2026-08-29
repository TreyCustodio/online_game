/**
 * Author - Trey Custodio
 * 
 * Designed by following this freeCodeCamp.org course:
 * "JavaScript Game Development Course for Beginners"
 * https://www.youtube.com/watch?v=GFO_txvwK_c&t=651s
 */

//  Metadata
const canvas = document.getElementById('canvas2');
const ctx = canvas.getContext('2d');
const CANVAS_WIDTH = canvas.width = 640;
const CANVAS_HEIGHT = canvas.height = 480;
let gameSpeed = 5;


//  Create background layer images
const backgroundLayer1 = new Image(); // has same property as document.createElement("img")
backgroundLayer1.src = 'images/city/background.png';

const backgroundLayer2 = new Image(); // has same property as document.createElement("img")
backgroundLayer2.src = 'images/city/city1plan.png';

const backgroundLayer3 = new Image(); // has same property as document.createElement("img")
backgroundLayer3.src = 'images/city/city2plan.png';

const backgroundLayer4 = new Image(); // has same property as document.createElement("img")
backgroundLayer4.src = 'images/city/city3plan.png';

const backgroundLayer5 = new Image(); // has same property as document.createElement("img")
backgroundLayer5.src = 'images/city/city4plan.png';


// Ensure all images and HTML elements are loaded before running
window.addEventListener('load', function(ev){
    // Set up the slider
    const slider = document.getElementById('slider');
    slider.value = gameSpeed;
    const showGameSpeed = document.getElementById('showGameSpeed');
    showGameSpeed.innerHTML = gameSpeed;

    slider.addEventListener('change', function(ev){
        gameSpeed = ev.target.value;
        showGameSpeed.innerHTML = ev.target.value;
    });
});


// Create a Layer Class
class Layer {
    constructor(image, speedModifier){
        this.x = 0;
        this.y = 0;
        this.width = 630;
        this.height = 360;
        this.image = image;
        this.speedModifer = speedModifier;
        this.speed = gameSpeed * this.speedModifer;
    }

    update(){
        // Update the layer's positional data
        this.speed = gameSpeed * this.speedModifer;
        if (this.x <= -this.width){
            this.x = 0;
        }

        this.x = this.x - this.speed;
    }

    draw(){
        // Draw Images
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        ctx.drawImage(this.image, this.x + this.width, this.y, this.width, this.height);
    }
}


// Instantiate each Layer
const layer1 = new Layer(backgroundLayer1, 0.5);
const layer2 = new Layer(backgroundLayer2, 0.5);
const gameObjects = [layer1, layer2];


// Animation Routine
function animate(){
    // Clear canvas
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Update and Draw Each Layer
    gameObjects.forEach(object => {
        object.update();
        object.draw();
    })

    requestAnimationFrame(animate);
};
animate();