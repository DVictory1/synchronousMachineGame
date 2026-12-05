
export default class PointerInputMouse{
    constructor(inputEventRegister,viewPort, clickThreshold = 200){
        this.inputEventRegister = inputEventRegister
        this.viewPort = viewPort
        this.pointerStartEvent = new Map()
        this.clickThreshold = clickThreshold
    }
   

    pointerDown(event){
        const pointers = this.pointerStartEvent
        const viewPort = this.viewPort
        const inputEventRegister = this.inputEventRegister
        const worldX = viewPort.viewPortToWorldX(event.offsetX)
        const worldY = viewPort.viewPortToWorldY(event.offsetY)
        event.worldX = worldX
        event.worldY = worldY
        pointers.set(event.button,event)
        switch(event.button){
            case 0:
                inputEventRegister.addEvent("mouseLeftDown",event)
                break
            case 1:
                inputEventRegister.addEvent("mouseMiddleDown",event)
                break
            case 2:
                inputEventRegister.addEvent("mouseRightDown",event)
                break
        }   
    }

    pointerMove(event){
        // Handle mouse pointer movement
        const viewPort = this.viewPort;
        const inputEventRegister = this.inputEventRegister;
        
        const worldX = viewPort.viewPortToWorldX(event.offsetX);
        const worldY = viewPort.viewPortToWorldY(event.offsetY);
        event.worldX = worldX;
        event.worldY = worldY;
        const worldDX = viewPort.viewPortToWorldXScale()*event.movementX;
        const worldDY = viewPort.viewPortToWorldYScale()*(-1*event.movementY);
        event.worldDX = worldDX;
        event.worldDY = worldDY;
       
        inputEventRegister.addEvent("mouseMove", event);

        // MouseEvent.buttons is a bitmask: left=1, right=2, middle=4.
        if (event.buttons & 1)
            inputEventRegister.addEvent("mouseLeftMove", event);
        if (event.buttons & 2)
            inputEventRegister.addEvent("mouseRightMove", event);
        if (event.buttons & 4)
            inputEventRegister.addEvent("mouseMiddleMove", event);
        
    }

    pointerUp(event){
        const viewPort = this.viewPort
        const inputEventRegister = this.inputEventRegister
        const pointerStartEvent = this.pointerStartEvent.get(event.button)
        const worldX = viewPort.viewPortToWorldX(event.offsetX)
        const worldY = viewPort.viewPortToWorldY(event.offsetY)
        event.worldX = worldX
        event.worldY = worldY
        this.pointerStartEvent.delete(event.button)

        const isClick = pointerStartEvent &&
            event.timeStamp - pointerStartEvent.timeStamp < this.clickThreshold

        switch(event.button){
            case 0:
                inputEventRegister.addEvent("mouseLeftUp",event)
                if (isClick) inputEventRegister.addEvent("mouseLeftClick",event)
                break
            case 1:
                inputEventRegister.addEvent("mouseMiddleUp",event)
                if (isClick) inputEventRegister.addEvent("mouseMiddleClick",event)
                break
            case 2:
                inputEventRegister.addEvent("mouseRightUp",event)
                if (isClick) inputEventRegister.addEvent("mouseRightClick",event)
                break
        }
    }

    pointerCancel(event){
        const viewPort = this.viewPort
        const inputEventRegister = this.inputEventRegister
        event.worldX = viewPort.viewPortToWorldX(event.offsetX)
        event.worldY = viewPort.viewPortToWorldY(event.offsetY)
        this.pointerStartEvent.delete(event.button)

        switch(event.button){
            case 0:
                inputEventRegister.addEvent("mouseLeftCancel",event)
                break
            case 1:
                inputEventRegister.addEvent("mouseMiddleCancel",event)
                break
            case 2:
                inputEventRegister.addEvent("mouseRightCancel",event)
                break
        }
    }

    lostPointerCapture(event){
        this.pointerCancel(event)
    }
}