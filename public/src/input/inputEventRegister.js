import StructOfArrays from "../utils/structOfArrays.js";

export default class InputEventRegister extends StructOfArrays{

    constructor(){
        super(100,{eventName:undefined,event:undefined},undefined)
    }

    addEvent(name,event){
        const row = this.getNextRow()
        row.name = name
        row.event = event
    }
}