import SceneGame from "../scene/sceneGame.js"

export default class Game{
    constructor(renderer, input, messenger,viewPort){
        this.renderer = renderer
        this.input = input
        
        this.allScenes = new Map()
        this.allScenes.set("gameScene", new SceneGame(messenger,this.renderer,viewPort))
        this.currScene = this.allScenes.get("gameScene")
        this.currScene.initialise()

    }

    update(dt){
        this.currScene.update(dt,this.renderer,this.input)
    }

    render(){
        
        const renderer = this.renderer
        renderer.clearScreen()
        renderer.setSingleDrawTexturedRec(true)
        this.currScene.render(renderer)
    }
}