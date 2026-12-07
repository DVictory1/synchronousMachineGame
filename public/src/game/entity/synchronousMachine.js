import M4 from "../../utils/m4math.js"
import Rotor from "./rotor.js"
import RotorTorqueGauge from "./rotorTorqueGauge.js"
import Stators from "./stators.js"

export default class SynchronousMachine{
    constructor(messenger,entityRegister,renderer,bank){
        
        this.xCoord=2
        this.yCoord=-3
        this.statorRadius=2
        this.entityRegister = entityRegister
        this.renderer = renderer
        this.stators = new Stators(messenger)
        this.rotor = new Rotor(this.xCoord,this.yCoord,entityRegister,messenger)
        this.bank = bank

        
        this.addStator(this.xCoord+this.statorRadius*Math.cos(M4.degToRad(0)),this.yCoord+this.statorRadius*Math.sin(M4.degToRad(0)),90)
        this.addStator(this.xCoord+this.statorRadius*Math.cos(M4.degToRad(45)),this.yCoord+this.statorRadius*Math.sin(M4.degToRad(45)),135)
        this.addStator(this.xCoord+this.statorRadius*Math.cos(M4.degToRad(90)),this.yCoord+this.statorRadius*Math.sin(M4.degToRad(90)),180)
        this.addStator(this.xCoord+this.statorRadius*Math.cos(M4.degToRad(135)),this.yCoord+this.statorRadius*Math.sin(M4.degToRad(135)),225)
        this.addStator(this.xCoord+this.statorRadius*Math.cos(M4.degToRad(180)),this.yCoord+this.statorRadius*Math.sin(M4.degToRad(180)),270)
        this.addStator(this.xCoord+this.statorRadius*Math.cos(M4.degToRad(225)),this.yCoord+this.statorRadius*Math.sin(M4.degToRad(225)),315)
        this.addStator(this.xCoord+this.statorRadius*Math.cos(M4.degToRad(270)),this.yCoord+this.statorRadius*Math.sin(M4.degToRad(270)),0)
        this.addStator(this.xCoord+this.statorRadius*Math.cos(M4.degToRad(315)),this.yCoord+this.statorRadius*Math.sin(M4.degToRad(315)),45)

        this.rotorGauge = new RotorTorqueGauge(4.5,7,this.rotor,this.entityRegister)

        messenger.receiveMessage("initUi",this.onInitUi.bind(this))
        

    }

    onInitUi(ui){
        const stators = this.stators
        for(let i = 0; i < stators.next;i++){
            const stator = stators.getRow(i)
            ui.addPressAndHoldListener(stator.entity,stators.activate.bind(stators,stator),stators.deactivate.bind(stators,stator))
        }
        
    }

    addStator(xCoord,yCoord,angle){
        const entity = this.entityRegister.addEntity(xCoord,yCoord,angle,1,1,1,6)
        const stator = this.stators.addStator(entity)
        return stator
    }

    update(dt){
        const stators = this.stators
        this.rotor.clearAcceleration()
        for(let i = 0; i < stators.next; i++){
            const stator = stators.getRow(i)
            if(stator.voltage === 0)
                continue
            this.rotor.applyForce(stator.voltage,stator.entity.rotZ)
            this.bank.charge(dt*stator.voltage*(1/stator.efficiency))
        }
        this.rotor.update(dt)
    }

    render(renderer){

    }


    onKeyPressed(event){
        switch(event.key){
            case "w":
                this.rotor.incrementBrake()
            break
            case "s":
                this.rotor.decrementBrake()
            break
        }
    }
}