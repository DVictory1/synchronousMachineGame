import GameMath from "../../utils/smoothStep.js"

export default class MarketOperator{
    constructor(messenger,bank){
        this.messenger = messenger
        this.newDemand = 0
        this.demandChangeTime = 40
        this.demandChangeTimeAccumulator = this.demandChangeTime

        this.currentDemand = 0

        this.oldDemand = 0

        this.setMarketOffer(0.015)
        this.bank = bank
        messenger.receiveMessage("powerSupplied",this.powerSupplied.bind(this))
    }

    powerSupplied(power){
        this.bank.pay(this.marketOffer*Math.min(this.newDemand,power))
    }

    setMarketOffer(value){
        this.marketOffer = value
        this.marketOfferString = "$"+(value*1000).toString()+"/KW"
    }

    update(dt){
        this.demandChangeTimeAccumulator+=dt
        
        if(this.demandChangeTimeAccumulator >= this.demandChangeTime){
            this.oldDemand = this.newDemand
            this.newDemand = Math.random()*20000

            
            this.messenger.postMessage("demandChanged",this.newDemand)
            this.messenger.postMessage("marketOfferChanged",this.marketOffer)
            this.demandChangeTimeAccumulator -= this.demandChangeTime
            this.demandChangeTimeAccumulator = 0
        }

        if(this.currentDemand !== this.newDemand){
                this.currentDemand = GameMath.smoothStepBetween(0,20,this.oldDemand,this.newDemand,this.demandChangeTimeAccumulator)
                this.messenger.postMessage("demandChanged",this.currentDemand)
        }
    }

    render(renderer){
        renderer.setDrawText()
        renderer.drawText(this.marketOfferString,0.1,0,7,0,0.2,0.2,0)
    }
}