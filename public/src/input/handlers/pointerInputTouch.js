export default class PointerInputTouch{
    constructor(inputEventRegister,viewPort, clickThreshold = 200){
        this.inputEventRegister = inputEventRegister
        this.viewPort = viewPort
        this.clickThreshold = clickThreshold
        this.pointerStartEvent = new Map()


    }
    

    pointerDown(event){
        const viewPort = this.viewPort
        const worldX = viewPort.viewPortToWorldX(event.offsetX)
        const worldY = viewPort.viewPortToWorldY(event.offsetY)
        event.worldX = worldX
        event.worldY = worldY
        this.pointerStartEvent.set(event.pointerId, event)
        this.inputEventRegister.addEvent("leftMouseDown", event)
    }

    pointerMove(event){
        const viewPort = this.viewPort
        event.worldX = viewPort.viewPortToWorldX(event.offsetX)
        event.worldY = viewPort.viewPortToWorldY(event.offsetY)
        event.worldDX = viewPort.viewPortToWorldXScale() * event.movementX
        event.worldDY = viewPort.viewPortToWorldYScale() * (-event.movementY)

        this.inputEventRegister.addEvent("leftMouseMove", event)
    }

    pointerUp(event){
        const viewPort = this.viewPort
        const inputEventRegister = this.inputEventRegister
        const pointerStartEvent = this.pointerStartEvent.get(event.pointerId)
        event.worldX = viewPort.viewPortToWorldX(event.offsetX)
        event.worldY = viewPort.viewPortToWorldY(event.offsetY)
        this.pointerStartEvent.delete(event.pointerId)

        const isClick = pointerStartEvent &&
            event.timeStamp - pointerStartEvent.timeStamp < this.clickThreshold

        inputEventRegister.addEvent("leftMouseUp", event)
        if (isClick) inputEventRegister.addEvent("leftMouseClick", event)
    }

    
}