/**
 * Author - Trey Custodio
 * 
 * Designed by following this freeCodeCamp.org course:
 * "JavaScript Game Development Course for Beginners"
 * https://www.youtube.com/watch?v=GFO_txvwK_c&t=651s
 */

//  Set the playerState variable
let playerState = 'idle_right';

const dropdown = document.getElementById('animations');
dropdown.addEventListener('change', function(ev){
    playerState = ev.target.value;
});


// Define the canvas and its context (2d)
const canvas = document.getElementById('canvas1');
const ctx = canvas.getContext('2d'); //Use canvas's drawing methods
ctx.imageSmoothingEnabled = false;

// Note: Canvas objects default to size 300 x 150,
// so you need to set these values exactly.
const CANVAS_WIDTH = canvas.width = 640;
const CANVAS_HEIGHT = canvas.height = 480;

// Upscale Value
const UPSCALE = 1.0;

// Define the player's sprite and positional data
const playerImage = new Image();
playerImage.src = "images/weaver.png"; // 48 x 48; 48 frames

const spriteWidth = 48;
const spriteHeight = 48; 

const staggerFrames = 5;

let pos_x = 0.0;
let pos_y = 0.0;

// Game Data
let gameFrame = 0;


// Sprite Animations Data Structure
const spriteAnimations = [];
const animationStates = [
    {
        name: 'idle_right',
        fileName: 'weaver.png',
        nFrames: 48,
        staggerFrames: 5,

    },

    {
        name: 'idle_left',
        fileName: 'weaver.png',
        nFrames: 48,
        staggerFrames: 5,
    }
];

// Builds *spriteAnimations* array where,
// *state* = the state in *animationStates*, and
// *index* = the state's location in *animationStates*
animationStates.forEach((state, index) => {
    let frames = {
        // loc: contains the location of each frame of the state
        loc: [],
    }

    // Runs through all the frames in each row, according to *nFrames*,
    // and assigns locations to each frame according to the sprite dimensions
    for (let j = 0; j < state.nFrames; j++){
        let positionX = j * spriteWidth;
        let positionY = index * spriteHeight;
        frames.loc.push({x: positionX, y: positionY});
    }

    // Assign the new location data to each state in spriteAnimations
    spriteAnimations[state.name] = frames;
});


// Animate the player's sprite
function animate(){
    // Clear the canvas
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Calculate the frame and wrap around based on *nFrames*
    let framePos = Math.floor(gameFrame / staggerFrames) % spriteAnimations[playerState].loc.length;
    // let framePos = Math.floor(gameFrame / staggerFrames) % nFrames;

    let frameX = spriteWidth * framePos;
    let frameY = spriteAnimations[playerState].loc[framePos].y;

    // Draw the sprite Image
    ctx.drawImage(playerImage, frameX, frameY,
        spriteWidth, spriteHeight,
        pos_x, pos_y,
        spriteWidth * UPSCALE, spriteHeight * UPSCALE);
    
    // Increase the *gameFrame*
    gameFrame++;
    requestAnimationFrame(animate);
};
animate();