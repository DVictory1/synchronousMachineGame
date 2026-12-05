import HandlerKeyBoardInput from "./handlers/handlerKeyboardInput.js"
import HandlerPointerInput from "./handlers/handlerPointerInput.js"
import InputEventRegister from "./inputEventRegister.js"

export default class Input{
    constructor(messenger,viewPort){
        this.inputEventRegister = new InputEventRegister()
        this.handlerKeyboardInput = new HandlerKeyBoardInput(this.inputEventRegister)
        this.handlerPointerInput = new HandlerPointerInput(this.inputEventRegister,viewPort)
        
        this.messenger = messenger
    }



    bindKeyBoardEvents($window){
        this.handlerKeyboardInput.bindWindowEvents($window)
    }

    bindPointerEvents($canvas){
        this.handlerPointerInput.bindCanvasEvents($canvas)
    }

    clearEvents(){
        this.inputEventRegister.reset()
    }

    update(dt,entityRegister){
        const inputEventRegister = this.inputEvents
        for(let i = 0; i < inputEventRegister.next; i++){
            const inputEvent = inputEventRegister.getRow(i)
            this.messenger.postMessage("inputEvent",inputEvent)
            this.messenger.postMessage(inputEvent.name,inputEvent.event)
        }
    }
    

    
    
}

