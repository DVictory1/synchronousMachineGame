import GameMath from "../../utils/smoothStep.js"

export default class Rotor{
    constructor(xCoord,yCoord,entityRegister,messenger){
        this.entity = entityRegister.addEntity(xCoord,yCoord,0,1.5,1.5,2,6)
        this.entity.renderFunc=this.render.bind(this)
        this.angularVelocity=0
        this.angularAcceleration=0
        this.angularInertia=4
        this.brakeTorque=0
        this.messenger = messenger
        this.totalShaftTorque=0
        this.brakeStep = 0.01
        this.brakeCoefficient = 0.2
        this.minGeneratorGain = 0.01
        this.generatorGain = 0
        this.effectiveAngle = 0
        this.r = 1
        this.g = 1
        this.b = 1
        messenger.receiveMessage("brakeGainChanged",this.brakeGainChanged.bind(this))
    }

    brakeGainChanged(gain){
        this.generatorGain = gain
    }

    clearAcceleration(){
        this.angularAcceleration = 0
    }

    applyForce(magnitude,angle){
        const effectiveAngle = (angle-this.entity.rotZ)*(Math.PI/180)
        this.effectiveAngle = Math.sin(effectiveAngle)*(magnitude>0)
        const torque = Math.sin(effectiveAngle)*magnitude
        this.totalShaftTorque += torque
        this.messenger.postMessage("torqueApplied",torque)
    }

    update(dt){
        this.brakeTorque = (this.angularVelocity*this.brakeCoefficient)*GameMath.lerp(this.minGeneratorGain,1,this.generatorGain)
        this.brakePower = this.brakeTorque*this.angularVelocity
        this.totalShaftTorque -= this.brakeTorque
        this.angularAcceleration = this.totalShaftTorque/this.angularInertia
        this.angularVelocity+=this.angularAcceleration*dt
        this.entity.rotZ+=this.angularVelocity*dt
        this.messenger.postMessage("rotorUpdated",this)
        this.totalShaftTorque = 0
     
    }

    render(renderer){
        const entity = this.entity
        const effectiveAngle = this.effectiveAngle
        
        this.b = 1*(1-0.5*Math.max(0,effectiveAngle))
        this.r = 1*(1+0.5*Math.min(0,effectiveAngle))
        this.g = 1*(1-0.5*Math.abs(effectiveAngle))
        renderer.drawTexturedRec(entity.xCoord,entity.yCoord,0,entity.width*2,entity.height*2,entity.rotZ,3,6)
        renderer.drawTexturedRecSwapWhite(entity.xCoord,entity.yCoord,0,entity.width,entity.height,entity.rotZ,entity.textureX,entity.textureY,this.r,this.g,this.b)
    }

    incrementBrake(){
        if(this.brakeCoefficient+this.brakeStep > this.maxBrakeCoefficient){
            this.brakeCoefficient = this.maxBrakeCoefficient
            return
        }
        this.brakeCoefficient+=this.brakeStep
    }

    decrementBrake(){
        if(this.brakeCoefficient-this.brakeStep < this.minBrakeCoefficient){
            this.brakeCoefficient = this.minBrakeCoefficient
            return
        }
        this.brakeCoefficient-=this.brakeStep
    }


}