import CollisionDetector from "../core/collisionDetector.js";
import Bank from "../game/entity/bank.js";
import EntityRegister from "../game/entity/entityRegister.js";
import MarketOperator from "../game/entity/marketOperator.js";
import PowerManagementSystem from "../game/entity/pms/powerManagementSystem.js";
import RotorBrakeGain from "../game/entity/rotorBrakeGain.js";
import SynchronousMachine from "../game/entity/synchronousMachine.js";
import UI from "../ui/ui.js";
import Scene from "./scene.js";


export default class SceneGame extends Scene{
    constructor (messenger,renderer,viewPort){
        super(messenger,renderer)

        this.state = ""
        this.messenger = messenger
        this.viewPort = viewPort
        this.entityRegister = new EntityRegister(100)
        this.ui = new UI(this.messenger,this.entityRegister)
        this.collisionDetector = new CollisionDetector()
        this.powerManagementSystem = new PowerManagementSystem(this.messenger)
        this.bank = new Bank(this.messenger)
        this.synchronousMachine = new SynchronousMachine(this.messenger,this.entityRegister,renderer,this.bank)
        this.marketOperator = new MarketOperator(this.messenger,this.bank)
        this.rotorBrakeGain = new RotorBrakeGain(this.entityRegister,this.messenger)
        
        this.forceAngle=0
        this.forceMagnitude=1   
        this.acceleration = 0
        this.velocity = 0
    }

    

    initialise(){
        this.viewPort.camera.fit(12,18)
        this.messenger.postMessage("initUi",this.ui)
    }

    update(dt,renderer,input){
        //process input
        const inputEvents = input.inputEventRegister
        for(let i = 0; i < inputEvents.next; i++){
            const inputEvent = inputEvents.getRow(i)
            this.messenger.postMessage("inputEvent",inputEvent)
            this.messenger.postMessage(inputEvent.name,inputEvent.event)
        }
        input.clearEvents()



        //update logic
        this.synchronousMachine.update(dt)
        this.powerManagementSystem.update(dt)
        this.marketOperator.update(dt)
        this.bank.update(dt)
        this.messenger.flushMessages()
    }

    render(renderer){

        renderer.setTexturedRecActive()
        renderer.setSingleDrawTexturedRec()

        for(let i = 0; i < this.entityRegister.entities.next; i++){
            const entity = this.entityRegister.entities.getRow(i)
            if(typeof entity.renderFunc === "function"){
                entity.renderFunc(renderer)
            }else{
                renderer.drawTexturedRec(entity.xCoord,entity.yCoord,0,entity.width,entity.height,entity.rotZ,entity.textureX,entity.textureY)
            }
            
        }
        this.powerManagementSystem.render(renderer)
        this.bank.render(renderer)
        this.marketOperator.render(renderer)
        this.rotorBrakeGain.render(renderer)
    }


}