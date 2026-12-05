import Camera from "./camera.js"

export default class CameraRegister{
    constructor(messenger){
        this.camera = new Camera()
        this.allCameras = new Map()
        this.messenger = messenger
    }

    addCamera(name,l=-1,r=1,b=-1,t=1,n=-1,f=1){
        const camera = new Camera(l,r,b,t,n,f)
        this.allCameras.set(name,camera)
        return camera
    }

    getCamera(name){
        const camera = this.allCameras.get(name)
        if(camera === undefined)
            throw new Error(`No camera with name ${name}`)
        return camera
    }
}