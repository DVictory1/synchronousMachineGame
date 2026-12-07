export default class RotorTorqueGauge{
    constructor(xCoord,yCoord,rotor,entityRegister){
        this.gauge=entityRegister.addEntity(xCoord,yCoord,0,1,1,3,6)
        this.gauge.renderFunc = this.render.bind(this)
        this.rotor=rotor
    }

    render(renderer){
        const gauge=this.gauge
        renderer.drawTexturedRecSwapWhite(gauge.xCoord,gauge.yCoord,0,gauge.width,gauge.height,0,gauge.textureX,gauge.textureY,this.rotor.r,this.rotor.g,this.rotor.b)
    }
}