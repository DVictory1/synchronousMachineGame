import StructOfArrays from "../../utils/structOfArrays.js";

export default class Stators extends StructOfArrays{
    constructor(messenger){
        
        const columnData={
            active:false,
            voltage:0,
            maxVoltage:100,
            efficiency:0.5,
            entity:undefined
        }
        super(0,columnData)
        this.messenger = messenger
        
    }


    addStator(entity){
        const stator = this.getNextRow()
        stator.entity = entity
        entity.renderFunc=this.render.bind(this,stator)
        return stator
    }

    activate(stator){
        if(stator.voltage > 0)
            return
        stator.voltage = stator.maxVoltage
    }

    deactivate(stator){
        if(stator.voltage <= 0)
            return
        stator.voltage = 0
    }

    render(stator,renderer){
        const entity = stator.entity
        let r,g,b = 1
        if(stator.voltage > 0){
            r=0.5
            b=1
            g=0.5
        }
        renderer.drawTexturedRec(entity.xCoord,entity.yCoord,0,1.5,1.5,entity.rotZ,entity.textureX,entity.textureY,r,g,b,1,0,0,0,1)
    }
}