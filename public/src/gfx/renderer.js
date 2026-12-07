import M4 from "../utils/m4math.js";
import GraphicsPipelineManager from "./pipeline/graphicsPipelineManager.js";
import TextRenderer from "./textRenderer.js";
import TexturedRecRenderer from "./texturedRecRenderer.js";

export default class Renderer{
    constructor(canvas,messenger){
        canvas = canvas[0] || canvas
        this.messenger = messenger

        canvas.width = canvas.clientWidth
        canvas.height = canvas.clientHeight
        this.canvasWidth = canvas.width
        this.canvasHeight = canvas.height
        this.ar = this.canvasWidth/this.canvasHeight
        this.mapBufferSize = 0

        const gl = canvas.getContext("webgl2");
        if(gl === null)
            throw new Error("Webgl2 Context Unavailable")

        this.gl = gl
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
        gl.viewport(0,0,this.canvasWidth, this.canvasHeight);
        console.log(this.canvasWidth)
        console.log(gl.getParameter(gl.VIEWPORT))
        gl.clearColor(0.7, 0.7, 0.7, 1)
        gl.enable(gl.DEPTH_TEST)
        gl.depthFunc(gl.LEQUAL)
        gl.enable(gl.BLEND)
        gl.blendFunc(gl.ONE, gl.ZERO)
        

        const graphicsPipeline = new GraphicsPipelineManager(gl)
        this.graphicsPipeline = graphicsPipeline

        this.texturedRecRenderer = new TexturedRecRenderer(gl,graphicsPipeline)
        this.digitRenderer = new TextRenderer(gl,graphicsPipeline,this.texturedRecRenderer)

        this.camera = undefined
        this.cameraMatrix = undefined

        this.translationMatrix = M4.identity();
        this.scaleMatrix = M4.identity();
        this.rotationMatrix = M4.identity();
        this.viewMatrix = M4.identity();

        this.messenger.receiveMessage("cameraChanged",this.onCameraChanged.bind(this))
    }

    onCameraChanged(camera){
        this.camera = camera
        this.cameraMatrix = camera.getCameraMatrix();
    }

    setTexturedRecActive(){
        this.texturedRecRenderer.setProgramActive(this.viewMatrix,this.cameraMatrix)
    }

    setSingleDrawTexturedRec(){
        this.texturedRecRenderer.setSingleDrawTexturedRec()
    }

    setInstancedDrawTexturedRec(){
        this.texturedRecRenderer.setInstancedDrawTexturedRec()
    }

    setDrawText(){
        this.digitRenderer.setDrawText()
    }

    drawTexturedRec(xCoord,yCoord,zCoord,scaleX,scaleY,angle,textureX,textureY,wr=1,wg=1,wb=1,br=0,bg=0,bb=0){
        this.texturedRecRenderer.drawTexturedRec(xCoord,yCoord,zCoord,scaleX,scaleY,angle,textureX,textureY,wr,wg,wb,br,bg,bb)
    }

    drawTexturedRecSwapBlack(xCoord,yCoord,zCoord,scaleX,scaleY,angle,textureX,textureY,br=0,bg=0,bb=0,ba=1){
        this.texturedRecRenderer.drawTexturedRec(xCoord,yCoord,zCoord,scaleX,scaleY,angle,textureX,textureY,1,1,1,1,br,bg,bb,ba)
    }

    drawTexturedRecSwapWhite(xCoord,yCoord,zCoord,scaleX,scaleY,angle,textureX,textureY,wr=1,wg=1,wb=1,wa=1){
        this.texturedRecRenderer.drawTexturedRec(xCoord,yCoord,zCoord,scaleX,scaleY,angle,textureX,textureY,wr,wg,wb,wa)
    }

    drawNumber(number,xCoord,yCoord,zCoord,scaleX,scaleY,angle,wr=1,wg=1,wb=1,br=0,bg=0,bb=0){
        this.digitRenderer.drawNumber(number,xCoord,yCoord,zCoord,scaleX,scaleY,angle,wr,wg,wb,br,bg,bb)
    }

    drawText(text,xCoord,yCoord,zCoord,scaleX,scaleY,angle,wr=1,wg=1,wb=1,br=0,bg=0,bb=0){
        this.digitRenderer.drawText(text,xCoord,yCoord,zCoord,scaleX,scaleY,angle,wr,wg,wb,br,bg,bb)
    }

    clearScreen(){
        const gl = this.gl
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    }

    setCameraWidth(width){
        this.camera.setWidth(width)
    }

    setCameraPosition(x,y){
        this.camera.setPosition(x,y)
    }

    canvasXToWorldX(canvasX){
        return this.camera.l + (canvasX / this.canvasWidth) * this.camera.width
    }

    canvasYToWorldY(canvasY){
        return this.camera.t - (canvasY / this.canvasHeight) * this.camera.height
    }

    

    
}