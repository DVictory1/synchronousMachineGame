export default class Bank{
    constructor(messenger){
        this.messenger = messenger

        this.xCoord=-2.5
        this.yCoord=7.5
        this.balance = 10000
        
        this.baseCosts = -100
        this.costs = this.baseCosts
        this.revenue = 0
        this.balanceUpdateAcumulator = 0
        this.marketOffer = 0
        this.updateStrings()
    }

    pay(money){
        this.revenue += money
        this.revenueString=this.toString(Math.round(this.revenue))
    }

    charge(money){
        this.costs -= money
        this.costsString=this.toString(Math.round(this.costs))
    }

    update(dt){
        this.balanceUpdateAcumulator += dt
        if(this.balanceUpdateAcumulator >= 30){
            this.balance+=this.revenue+this.costs
            this.revenue = 0
            this.costs = this.baseCosts
            this.updateStrings()
            this.balanceUpdateAcumulator-=30
        }
    }

    toString(number){
        return "$"+number.toString()
    }

    updateStrings(){
        this.costsString = this.toString(Math.round(this.costs))
        this.revenueString = this.toString(Math.round(this.revenue))
        this.balanceString = this.toString(Math.round(this.balance))
    }

    render(renderer){
        renderer.setDrawText()
        renderer.drawText("BANK",0.2,this.xCoord,this.yCoord,0,0.2,0.2,0)
        renderer.drawText(this.revenueString,0.2,this.xCoord,this.yCoord-1,0,0.2,0.2,0,1,1,1,0.2,0.7,0.2)
        renderer.drawText(this.costsString,0.2,this.xCoord,this.yCoord-1.4,0,0.2,0.2,0,1,1,1,0.8,0.2,0.2)
        renderer.drawText(this.balanceString,0.2,this.xCoord,this.yCoord-1.8,0,0.2,0.2,0,1,1,1,0,0,0)
    }
}