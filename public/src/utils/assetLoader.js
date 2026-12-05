


class AssetLoader{

    constructor(){
        this.allImages = new Map()
    }

    loadImage(name,path,callback=undefined){
        return new Promise((resolve, reject) => {
                const img = new Image();
                img.crossOrigin = "Anonymous";
                img.onload =  ()=>{
                    this.allImages.set(name,img)
                    resolve(img)
                }
                img.onerror = function (e) {
                    reject(new Error("Failed to load image: " + path));
                }
                img.src = path;
            }).then((image)=>{if(callback!==undefined){callback(image)}})
    }

    getImage(name){
        const image = this.allImages.get(name)
        if(image === undefined)
            throw new Error("image with name "+name+" doesn't extist")
        return image
    }

}

const assetLoader = new AssetLoader()
export default assetLoader
