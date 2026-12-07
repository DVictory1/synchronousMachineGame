import CollisionDetector from "../../core/collisionDetector.js";
import StructOfArrays from "../../utils/structOfArrays.js";

export default class SystemCapture extends StructOfArrays{
    constructor(messenger){
        super(0,{entity:undefined,onCaptureStart:undefined,onCaptureMove:undefined,onCaptureEnd:undefined,captured:undefined},undefined)
        messenger.receiveMessage("mouseLeftDown",this.onMouseLeftDown.bind(this))
        messenger.receiveMessage("mouseLeftMove",this.onMouseLeftMove.bind(this))
        messenger.receiveMessage("mouseLeftUp",this.onMouseLeftUp.bind(this))
        messenger.receiveMessage("mouseLeftCancel",this.onMouseLeftUp.bind(this))

        messenger.receiveMessage("touchDown",this.onTouchDown.bind(this))
        messenger.receiveMessage("touchMove",this.onTouchMove.bind(this))
        messenger.receiveMessage("touchUp",this.onTouchUp.bind(this))
        messenger.receiveMessage("touchCancel",this.onTouchUp.bind(this))
    }

    addEntity(entity,onCaptureStart,onCaptureMove,onCaptureEnd){
        const element = this.getNextRow()
        element.entity = entity
        element.onCaptureStart = onCaptureStart
        element.onCaptureMove = onCaptureMove
        element.onCaptureEnd = onCaptureEnd
    }

    onMouseLeftDown(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            const result = CollisionDetector.isPointInRectangle(event.worldX,event.worldY,entity.xCoord,entity.yCoord,entity.width,entity.height)
            if(!result)
                continue
            element.captured = true
            element.onCaptureStart(entity)
        }
    }

    onMouseLeftMove(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            if(element.captured === undefined)
                continue
            element.onCaptureMove(entity,event.worldX,event.worldY,event.worldDX,event.worldDY)
            
        }
    }

    onMouseLeftUp(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            if(element.captured === undefined)
                continue
            element.captured = undefined
            element.onCaptureEnd(entity,event.worldDX,event.worldDY)
            
        }
    }

    onTouchDown(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            const result = CollisionDetector.isPointInRectangle(event.worldX,event.worldY,entity.xCoord,entity.yCoord,entity.width,entity.height)
            if(!result)
                continue
            element.captured = event.pointerId
            element.onCaptureStart(entity)
        }
    }

    onTouchMove(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            if(element.captured !== event.pointerId)
                continue
            element.onCaptureMove(entity,event.worldX,event.worldY,event.worldDX,event.worldDY)
            
        }
    }

    onTouchUp(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            if(element.captured !== event.pointerId)
                continue
            element.captured = false
            element.onCaptureEnd(entity,event.worldDX,event.worldDY)
            
        }
    }

    
}