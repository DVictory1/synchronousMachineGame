export default class TextureAtlas { 
    constructor(texture, width, height) {
        this.texture = texture
        this.width = width;
        this.height = height;
        this.widthScale = 1 / width;
        this.heightScale = 1 / height;
    }
}