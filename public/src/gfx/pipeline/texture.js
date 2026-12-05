 export default class Texture{
    constructor(gl, name, image, binding, textureUnit=0, parameters=undefined) {
        this.gl = gl;
        this.name = name
        this.id = this.gl.createTexture();
        this.textureUnit = textureUnit
        this.binding = binding
        this.bufferImage(image)
        if(parameters !== undefined){
            this.setParameters(parameters)
        }

    }

    bind(){
        this.gl.activeTexture(this.gl.TEXTURE0+this.textureUnit);
        this.gl.bindTexture(this.binding, this.id);
    }

    bufferImage(image){
        this.bind()
        this.image = image
        this.gl.texImage2D(this.binding, 0, this.gl.RGBA, this.gl.RGBA, this.gl.UNSIGNED_BYTE, image);
        //this.gl.generateMipmap(this.binding);
    }

    setParameter(name,value){
        this.bind()
        this.gl.texParameteri(this.binding, name,value);
    }

    setParameters(parameters){
        for(const parameter of parameters){
            this.setParameter(parameter.name,parameter.value)
        }
    }

 }
 
 