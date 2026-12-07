export default class LevelSystem{
    constructor(messenger){
        this.messenger = messenger
        this.levelTime = 120
        this.levelCount = 0
        this.timeAccumulator = 0
        this.state = "stop"
    }

    startLevel(){
        this.levelCount++
        this.timeAccumulator = 0
        this.messenger.queueMessage("levelStarted",{count:this.levelCount})
    }

    update(dt){
        this.timeAccumulator+=dt
        if(this.timeAccumulator >= this.levelTime){
            //end level
        }
    }

    stopLevel(){
        this.messenger.queueMessage("levelStopped",{count:this.levelCount})
    }
}