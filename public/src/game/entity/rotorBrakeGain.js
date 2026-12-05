
export default class RotorBrakeGain{
    constructor(entityRegister,messenger){

        this.messenger = messenger
        messenger.receiveMessage("keyPressed",this.onKeyPressed.bind(this))
        messenger.receiveMessage("initUi",this.onInitUi.bind(this))
    }

    onInitUi(ui){
        this.slider = ui.addSlider(-5,-3,1,5)
        this.slider.setOnGainChanged(this.onGainChanged.bind(this))
    }

    setGain(value){
        this.slider.setGain(value)
    }

    slideKnob(dy){
        this.slider.slideKnob(dy)
    }

    onGainChanged(value){
        this.messenger.postMessage("brakeGainChanged",value)
    }

    onKeyPressed(event){
        switch(event.key){
            case "w":
                this.slideKnob(0.1)
            break
            case "s":
                this.slideKnob(-0.1)
            break
        }
    }

    render(renderer){
        renderer.drawText("GENERATOR GAIN",0.2,-6,0,0,0.2,0.2,0)
    }
}