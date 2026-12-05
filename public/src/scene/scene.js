export default class Scene{
    constructor(messenger,renderer){
        this.messenger = messenger
        this.renderer = renderer
        this.camera = renderer.camera
    }
}