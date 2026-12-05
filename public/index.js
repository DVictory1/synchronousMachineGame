
import Game from "./src/game/game.js";
import CameraRegister from "./src/gfx/cameraRegister.js";
import Renderer from "./src/gfx/renderer.js";
import ViewPort from "./src/gfx/viewPort.js";
import Input from "./src/input/input.js";
import assetLoader from "./src/utils/assetLoader.js";
import Messenger from "./src/utils/messenger.js";


let accumulator = 0;
const fixedStep = 1/60;
let lastTime = performance.now();
let gameUpdateTime = performance.now()

$(async ()=>{
    const $body = $("body").css("text-align","center")
    const $canvas = $("<canvas>").appendTo($body).attr({width:800,height:600}).css("border","1px solid black")
    await assetLoader.loadImage("tileSheet","/assets/images/tileSheet.png")
    await assetLoader.loadImage("charSheet","/assets/images/charSheet.png")
    const messenger = new Messenger()
    const renderer = new Renderer($canvas[0],messenger)
    const cameraRegister = new CameraRegister()
    const viewPort = new ViewPort($canvas,messenger,cameraRegister)
    const input = new Input(messenger,viewPort)
    input.bindPointerEvents($canvas)
    input.bindKeyBoardEvents($(window))
    const game = new Game(renderer,input,messenger)

    function gameLoop(timestamp) {
        let dt = (timestamp - lastTime) / 1000;
        lastTime = timestamp;

        accumulator += dt;

        while (accumulator >= fixedStep) {
            const start = performance.now()
            game.update(fixedStep);
            //console.log("Update Time: "+(start-performance.now())/1000)
            accumulator -= fixedStep;
        }
        const start = performance.now()
        game.render();
        //console.log("Render Time: "+(start-performance.now())/1000)
        requestAnimationFrame(gameLoop);
    }
    requestAnimationFrame(gameLoop);
})
