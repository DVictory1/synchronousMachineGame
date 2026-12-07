import CollisionDetector from "../../core/collisionDetector.js";
import StructOfArrays from "../../utils/structOfArrays.js";

export default class SystemPressAndHold extends StructOfArrays{
    constructor(messenger){
        super(0,{entity:undefined,onHoldStart:undefined,onHoldEnd:undefined,held:undefined})

        messenger.receiveMessage("mouseLeftDown",this.onMouseLeftDown.bind(this))
        messenger.receiveMessage("mouseLeftMove",this.onMouseLeftMove.bind(this))
        messenger.receiveMessage("mouseLeftUp",this.onMouseLeftUp.bind(this))
        messenger.receiveMessage("mouseLeftCancel",this.onMouseLeftUp.bind(this))

        messenger.receiveMessage("touchDown",this.onTouchDown.bind(this))
        messenger.receiveMessage("touchMove",this.onTouchMove.bind(this))
        messenger.receiveMessage("touchUp",this.onTouchUp.bind(this))
        messenger.receiveMessage("touchCancel",this.onTouchUp.bind(this))
    }

    addEntity(entity,onHoldStart,onHoldEnd){
        const element = this.getNextRow()
        element.entity = entity
        element.onHoldStart = onHoldStart
        element.onHoldEnd = onHoldEnd
    }

    onMouseLeftDown(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            const result = CollisionDetector.isPointInRectangle(event.worldX,event.worldY,entity.xCoord,entity.yCoord,entity.width,entity.height)
            if(!result)
                continue
            this.startHold(element,entity)
        }
    }

    onMouseLeftMove(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            const result = CollisionDetector.isPointInRectangle(event.worldX,event.worldY,entity.xCoord,entity.yCoord,entity.width,entity.height)
            switch(element.held){
                case 1:
                    if(result)
                        continue
                    this.endHold(element,entity)
                    break
                default:
                    if(!result)
                        continue
                    this.startHold(element,entity)
                    break
            }
        }
    }

    onMouseLeftUp(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            const result = CollisionDetector.isPointInRectangle(event.worldX,event.worldY,entity.xCoord,entity.yCoord,entity.width,entity.height)
            if(!result || element.held===undefined)
                continue
            this.endHold(element,entity)
        }
    }

    onTouchDown(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            const result = CollisionDetector.isPointInRectangle(event.worldX,event.worldY,entity.xCoord,entity.yCoord,entity.width,entity.height)
            if(!result)
                continue
            this.startHold(element,entity,event.pointerId)
        }
    }

    onTouchMove(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            const result = CollisionDetector.isPointInRectangle(event.worldX,event.worldY,entity.xCoord,entity.yCoord,entity.width,entity.height)
            switch(element.held){
                case event.pointerId:
                    if(result)
                        continue
                    this.endHold(element,entity)
                    break
                default:
                    if(!result)
                        continue
                    this.startHold(element,entity,event.pointerId)
                    break
            }
        }
    }

    onTouchUp(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            const result = CollisionDetector.isPointInRectangle(event.worldX,event.worldY,entity.xCoord,entity.yCoord,entity.width,entity.height)
            if(!result || element.held !== event.pointerId)
                continue
            this.endHold(element,entity)
        }
    }

    startHold(element,entity,pointerId=1){
        element.held = pointerId
        element.onHoldStart(entity)
    }

    endHold(element,entity){
        element.held = undefined
        element.onHoldEnd(entity)
    }

    
}