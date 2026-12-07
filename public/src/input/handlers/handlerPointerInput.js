import PointerInputMouse from "./pointerInputMouse.js"
import PointerInputTouch from "./pointerInputTouch.js"

export default class HandlerPointerInput{
    constructor(inputEventRegister, viewPort){
        
        this.inputEventRegister = inputEventRegister
        this.viewPort = viewPort
        this.inputHandlers = new Map()
        this.inputHandlers.set("mouse", new PointerInputMouse(inputEventRegister,viewPort))
        this.inputHandlers.set("touch", new PointerInputTouch(inputEventRegister,viewPort))
        
    }

    bindCanvasEvents($canvas){
        $canvas.on("pointerdown",this.pointerDown.bind(this))
        $canvas.on("pointermove",this.pointerMove.bind(this))
        $canvas.on("pointerup",this.pointerUp.bind(this))
        $canvas.on("pointercancel",this.pointerCancel.bind(this))
        $canvas.on("lostpointercapture",this.pointerCancel.bind(this))
        $canvas.on("contextmenu", function(event) {
            event.preventDefault();
        });
        $canvas.css({"touch-action":"none"})
    }

    pointerDown(event){
        event = event.originalEvent || event
        event.preventDefault()
        const handler = this.inputHandlers.get(event.pointerType)
        if(handler === undefined)
            return
        handler.pointerDown(event)
    }

    pointerMove(event){
        event = event.originalEvent || event
        event.preventDefault()
        const handler = this.inputHandlers.get(event.pointerType)
        if(handler === undefined)
            return
        handler.pointerMove(event)
    }

    pointerUp(event){
        event = event.originalEvent || event
        event.preventDefault()
        const handler = this.inputHandlers.get(event.pointerType)
        if(handler === undefined)
            return
        handler.pointerUp(event)
    }

    pointerCancel(event){
        event = event.originalEvent || event
        event.preventDefault()
        const handler = this.inputHandlers.get(event.pointerType)
        if(handler === undefined)
            return
        handler.pointerCancel(event)
    }

    lostPointerCapture(event){
        this.pointerCancel(event)
    }

    

    
}