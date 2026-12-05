export default class Rotor{
    constructor(xCoord,yCoord,entityRegister,messenger){
        this.entity = entityRegister.addEntity(xCoord,yCoord,0,1,1,2,6)
        this.entity.renderFunc=this.render.bind(this)
        this.angularVelocity=0
        this.angularAcceleration=0
        this.angularInertia=4
        this.brakeTorque=0
        this.messenger = messenger
        this.totalShaftTorque=0
        this.brakeStep = 0.01
        this.maxBrakeCoefficient = 0.2
        this.minBrakeCoefficient = 0.001
        this.brakeCoefficient = this.minBrakeCoefficient
        this.brakeCoefficientRange=this.maxBrakeCoefficient-this.minBrakeCoefficient

        messenger.receiveMessage("brakeGainChanged",this.brakeGainChanged.bind(this))
    }

    brakeGainChanged(gain){
        this.brakeCoefficient = this.minBrakeCoefficient+this.brakeCoefficientRange*gain
    }

    clearAcceleration(){
        this.angularAcceleration = 0
    }

    applyForce(magnitude,angle){
        const effectiveAngle = (angle-this.entity.rotZ)*(Math.PI/180)
        const torque = Math.sin(effectiveAngle)*magnitude
        this.totalShaftTorque += torque
        this.messenger.postMessage("torqueApplied",torque)
    }

    update(dt){
        this.brakeTorque = this.angularVelocity*this.brakeCoefficient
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
        renderer.drawTexturedRec(entity.xCoord,entity.yCoord,0,1,1,entity.rotZ,entity.textureX,entity.textureY)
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