import Slider from "./components/slider.js";
import SystemCapture from "./eventSystems/systemCapture.js";
import SystemPressAndHold from "./eventSystems/systemPressAndHold.js";

export default class UI{
    constructor(messenger, entityRegister){
        this.entityRegister = entityRegister
        this.messenger = messenger
        this.systemCapture = new SystemCapture(messenger)
        this.systemPressAndHold = new SystemPressAndHold(messenger)
    }

    addSlider(xCoord,yCoord,width,height){
        const slider = new Slider(xCoord,yCoord,width,height,this.entityRegister)
        this.addCaptureListener(slider.knob,()=>{},slider.onCaptureMove.bind(slider),()=>{})
        return slider
    }

    addCaptureListener(entity,onCaptureStart,onCaptureMove,onCaptureEnd){
        this.systemCapture.addEntity(entity,onCaptureStart,onCaptureMove,onCaptureEnd)
    }

    addPressAndHoldListener(entity,onHoldStart,onHoldEnd){
        this.systemPressAndHold.addEntity(entity,onHoldStart,onHoldEnd)
    }
}