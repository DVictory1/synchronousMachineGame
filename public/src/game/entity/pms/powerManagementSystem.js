import Graph from "./graph/graph.js";

export default class PowerManagementSystem{
    constructor(messenger){
        this.powerGraph = new Graph(10,5,60,100)
        this.powerGraph.setPosition(-5,0)

        this.messenger = messenger
        this.timeAccumulator = 0
        this.powerAccumulator = 0
        this.powerDemand = 0

        this.messenger.receiveMessage("rotorUpdated",this.rotorUpdated.bind(this))
        this.messenger.receiveMessage("demandChanged",this.demandChanged.bind(this))
    }

    rotorUpdated(rotor){
        this.powerAccumulator = rotor.brakePower
    }

    demandChanged(demand){
        this.powerDemand = demand
    }

    update(dt){
        this.timeAccumulator += dt
        if(this.timeAccumulator >= 1){
            this.powerGraph.shiftValuesLeft()
            this.powerGraph.setBarValue("supply",59,this.powerAccumulator)
            this.powerGraph.setBarValue("demand",59,this.powerDemand)
            this.powerGraph.setBarValue("filled",59,Math.min(this.powerAccumulator,this.powerDemand))
            this.messenger.postMessage("powerSupplied",this.powerAccumulator)
            this.powerAccumulator = 0
            this.timeAccumulator -= 1
        }
    }

    render(renderer){
        this.powerGraph.render(renderer)
    }
}