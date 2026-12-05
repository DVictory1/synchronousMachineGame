import CollisionDetector from "../../core/collisionDetector.js";
import StructOfArrays from "../../utils/structOfArrays.js";

export default class SystemCapture extends StructOfArrays{
    constructor(messenger){
        super(0,{entity:undefined,onCaptureStart:undefined,onCaptureMove:undefined,onCaptureEnd:undefined,captured:false},undefined)
        messenger.receiveMessage("mouseLeftDown",this.onMouseLeftDown.bind(this))
        messenger.receiveMessage("mouseLeftMove",this.onMouseLeftMove.bind(this))
        messenger.receiveMessage("mouseLeftUp",this.onMouseLeftUp.bind(this))
        messenger.receiveMessage("mouseLeftCancel",this.onMouseLeftUp.bind(this))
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
            if(!element.captured)
                continue
            element.onCaptureMove(entity,event.worldDX,event.worldDY)
            
        }
    }

    onMouseLeftUp(event){
        for(let i = 0; i < this.next; i++){
            const element = this.getRow(i)
            const entity = element.entity
            if(!element.captured)
                continue
            element.captured = false
            element.onCaptureEnd(entity,event.worldDX,event.worldDY)
            
        }
    }

    
}