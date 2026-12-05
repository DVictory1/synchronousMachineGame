import StructOfArrays from "../../utils/structOfArrays.js";

export default class EntityRegister{
    constructor(size){
        const entityData = {
            xCoord:0,
            yCoord:0,
            rotZ:0,
            width:0,
            height:0,
            textureX:0,
            textureY:0,
            renderFunc:undefined,
            hidden:true,
        }
        this.entities = new StructOfArrays(100,entityData)
    }

    addEntity(xCoord,yCoord,rotZ,width,height,textureX,textureY){
        const entity = this.entities.getNextRow()
        entity.xCoord = xCoord
        entity.yCoord = yCoord
        entity.rotZ = rotZ
        entity.width = width
        entity.height = height
        entity.textureX = textureX
        entity.textureY = textureY
        return entity
    }

    
}