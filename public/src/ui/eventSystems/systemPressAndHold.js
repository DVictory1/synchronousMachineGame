import CollisionDetector from "../../core/collisionDetector.js";
import StructOfArrays from "../../utils/structOfArrays.js";

export default class SystemPressAndHold extends StructOfArrays{
    constructor(messenger){
        super(0,{entity:undefined,onHoldStart:undefined,onHoldEnd:undefined,held:false})

        messenger.receiveMessage("mouseLeftDown",this.onMouseLeftDown.bind(this))
        messenger.receiveMessage("mouseLeftMove",this.onMouseLeftMove.bind(this))
        messenger.receiveMessage("mouseLeftUp",this.onMouseLeftUp.bind(this))
        messenger.receiveMessage("mouseLeftCancel",this.onMouseLeftUp.bind(this))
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
                case true:
                    if(result)
                        continue
                    this.endHold(element,entity)
                    break
                case false:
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
            if(!result || !element.held)
                continue
            this.endHold(element,entity)
        }
    }

    startHold(element,entity){
        element.held = true
        element.onHoldStart(entity)
    }

    endHold(element,entity){
        element.held = false
        element.onHoldEnd(entity)
    }

    
}