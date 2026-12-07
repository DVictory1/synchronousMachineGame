
export default class Slider{
    constructor(xCoord,yCoord,width,height,entityRegister){
        this.xCoord = xCoord
        this.yCoord = yCoord
        this.width = width
        this.height = height
        this.onGainChanged = undefined

        this.maxY = this.yCoord+this.height/2
        this.minY = this.yCoord-this.height/2
        this.range = this.maxY-this.minY
        this.gain = 0
        this.knob = entityRegister.addEntity(this.xCoord,this.yCoord-this.height/2,0,1*width,0.2*height,0,6)
        this.bar = entityRegister.addEntity(this.xCoord,this.yCoord,0,0.2*width,1*height,0,6)
        

    }

    onCaptureMove(entity,xCoord,yCoord,dx,dy){
        this.slideKnob(yCoord-this.knob.yCoord)
    }

    setOnGainChanged(callback){
        this.onGainChanged = callback
    }

    slideKnob(dy){
        const knob = this.knob
        knob.yCoord += dy
        if(knob.yCoord > this.maxY)
            knob.yCoord = this.maxY
        if(knob.yCoord < this.minY)
            knob.yCoord = this.minY

        this.calcGain()
    }

    setGain(value){
        if(value > 1 || value < 0)
            throw new Error("gain must be between 1 and 0")
        this.knob.yCoord = this.minY+this.range*value
        this.calcGain()
    }

    calcGain(){
        this.gain = (this.knob.yCoord-this.minY)/(this.range)
        if(this.onGainChanged !== undefined)
            this.onGainChanged(this.gain)
    }

    


}