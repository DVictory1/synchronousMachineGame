
export default class ViewPort{

    constructor($canvas,messenger,cameraRegister){
        this.messenger = messenger
        this.cameraRegister = cameraRegister
        this.width = $canvas.width()
        this.height = $canvas.height()
        this.ar = this.width/this.height
        const camera = cameraRegister.addCamera("main")
        camera.setAspectRatio(this.ar)
        camera.setWidth(20)
        this.setCamera("main")
       
         
    }

    setCamera(name){
        const camera = this.cameraRegister.getCamera(name)
        if(this.camera === camera)
            return
        this.camera = camera
        this.messenger.postMessage("cameraChanged",camera)
    }

    getCamera(){
        return this.camera
    }

    viewPortToWorldX(xCoord){
        return this.camera.normalisedToWorldX(this.normaliseXCoord(xCoord))
    }

    viewPortToWorldY(yCoord){
        return this.camera.normalisedToWorldY(this.normaliseYCoord(yCoord))
    }

    normaliseXCoord(xCoord){
        return xCoord / this.width
    }

    normaliseYCoord(yCoord){
        return (this.height - yCoord) / this.height
    }

    viewPortToWorldXScale(){
        return this.camera.width / this.width
    }

    viewPortToWorldYScale(){
        return this.camera.height / this.height
    }

}