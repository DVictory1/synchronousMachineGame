import StructOfArrays from "../../../../utils/structOfArrays.js";

export default class Graph{
    constructor(width,height,scaleX,scaleY){
        this.xCoord = 0
        this.yCoord = 0
        this.width = width
        this.height = height
        this.numIntervals= 5
        this.intervalHeightStep = height/this.numIntervals
        this.intervals=new Array(this.numIntervals).fill(0)
        this.steps=0
        this.bars = new StructOfArrays(scaleX,{supply:0,demand:0,filled:0})
        this.setScaleX(scaleX)
        this.setScaleY(scaleY)
        
        
    }

    shiftValuesLeft(){
        for(let i = 0; i < this.bars.length; i++){
            const bar = this.bars.getRow(i)
            if(i === this.bars.length-1){
                bar.supply = 0
                bar.demand = 0
                continue
            }
            const bar2 = this.bars.getRow(i+1)
            bar.supply = bar2.supply
            bar.demand = bar2.demand
            bar.filled = bar2.filled
        }
    }

    setLastBarValue(name,y){
        this.setBarValue(name,this.bars.length-1,y)
    }

    setBarValue(name,x,y){
        if(x < 0 || x >= this.bars.length)
            throw new Error(`${x} is out of graph scale`)
        this.bars.getRow(x)[name] = y
        let maxVal = Math.max(...this.bars.columns["supply"],...this.bars.columns["demand"])
        this.setScaleY(maxVal)
    }

    getBarValue(name,x){
        if(x < 0 || x >= this.bars.length)
            throw new Error(`${x} is out of graph scale`)
        return this.bars.getRow(x)[name]
    }

    setScaleX(scaleX){
        this.scaleX = scaleX
        this.scaleXFactor = this.width/scaleX
    }

    setScaleY(scaleY){
        this.scaleY = scaleY
        this.scaleYFactor = this.height/scaleY

        const steps = scaleY/this.numIntervals
        this.steps = steps
        for(let i = 0; i < this.intervals.length; i++){
            this.intervals[i]=(i+1)*steps
        }
    }

    

    setPosition(x,y){
        this.xCoord = x
        this.yCoord = y
    }

    render(renderer){
        
        this.renderSeries(renderer,"demand",0.8,0.2,0.2)
        this.renderSeries(renderer,"supply",0.2,0.2,0.8)
        this.renderSeries(renderer,"filled",0.2,0.8,0.2)
        renderer.drawTexturedRec(this.xCoord+this.width/2,this.yCoord,0,this.width,0.05,0,0,6)
        renderer.drawTexturedRec(this.xCoord,this.yCoord+this.height/2,0,0.05,this.height,0,0,6)
        renderer.setDrawText()
        
        for(let i = 0; i < this.intervals.length; i++){
            const text = Math.round(this.intervals[i])/1000+"KW"
            renderer.drawText(text,0.2,this.xCoord+1*this.scaleXFactor,this.yCoord+((i+1)*(this.intervalHeightStep)),0,0.2,0.2,0)
        }
        
    }

    renderSeries(renderer,name,r=0,g=0,b=0){
        for(let i = 0; i < this.bars.length; i++){
            const bar = this.bars.getRow(i)
            const xCoord = this.xCoord+((i*this.scaleXFactor))
            const yCoord = this.yCoord+((bar[name]*this.scaleYFactor))
            const barHeight = yCoord-this.yCoord
            const barYCoord = this.yCoord+barHeight/2
            if(i>0){
                const prevIndex = i-1
                const prevBar = this.bars.getRow(prevIndex)
                const prevXCoord = this.xCoord+(((prevIndex+0.5)*this.scaleXFactor))
                const prevYCoord = this.yCoord+((prevBar[name]*this.scaleYFactor))
                const height = (bar[name]-prevBar[name])*this.scaleYFactor
                renderer.drawTexturedRecSwapBlack(prevXCoord,prevYCoord+height/2,0,0.05,height,0,0,6,r,g,b)
            }
            renderer.drawTexturedRecSwapBlack(xCoord,yCoord,0,1*this.scaleXFactor,0.05,0,0,6,r,g,b)
            renderer.drawTexturedRecSwapBlack(xCoord,barYCoord,0,1*this.scaleXFactor,barHeight,0,0,6,r,g,b,0.5)
            
            
        }
    }


}