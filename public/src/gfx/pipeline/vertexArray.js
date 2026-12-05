export default class VertexArray{
    constructor(gl,name){
        this.id = gl.createVertexArray()
        this.name = name
        this.allAttributes = new Map()
        this.allBuffers = new Map()
        this.gl = gl
		gl.bindVertexArray(this.id)
    }

    bind(){
        this.gl.bindVertexArray(this.id)
    }

    setVertexAttribute(position,vertexAttribute,isArray=true){
        this.bind()
        const buffer = vertexAttribute.buffer
        this.allBuffers.set(buffer.name,buffer)
        this.allAttributes.set(vertexAttribute.name,{position,vertexAttribute})
        if(isArray)
            vertexAttribute.set(position)
    }

    getAttributeData(name){
        this.bind()
        return this.getAttributeByName(name).vertexAttribute.get(this.getAttributePostionByName(name))
    }

    getAllAttributePointers(){
        this.bind()
        const data = []
        for(let i = 0; i < this.allAttributes.length; i++){
            data.push(this.allAttributes[i].get(i))
        }
        return data
    }

    getAttributeByName(name){
        return this.allAttributes.get(name)
    }

    getAttributePostionByName(name){
        return this.allAttributes.get(name).position
    }

    enableAttributeByName(name){
        this.bind()
        this.gl.enableVertexAttribArray(this.getAttributePostionByName(name))
    }

    enableAttribute(position){
        this.bind()
        this.gl.enableVertexAttribArray(position)
    }

    enableAllAttributes(){
        this.bind()
        for(const [index, attribute] of this.allAttributes.entries()){
            this.gl.enableVertexAttribArray(index)
        }
    }

    disableAttributeByName(name){
        this.bind()
        this.gl.disableVertexAttribArray(this.getAttributePostionByName(name))
    }

    disableAttribute(position){
        this.bind()
        this.gl.disableVertexAttribArray(position)
    }

    disableAllAttributes(){
        this.bind()
        for(const [index, attribute] of this.allAttributes.entries()){
            this.gl.disableVertexAttribArray(index)
        }
    }


    setAttributeConstant(name,value0,value1=0,value2=0,value3=0){
        this.bind()
        const {position,vertexAttribute} = this.getAttributeByName(name)
        switch (vertexAttribute.type) {
            case "1f":
                this.gl.vertexAttrib1f(position, value0);
                break;
            case "2f":
                this.gl.vertexAttrib2f(position, value0, value1);
                break;
            case "3f":
                this.gl.vertexAttrib3f(position, value0, value1, value2);
                break;
            case "4f":
                this.gl.vertexAttrib4f(position, value0, value1, value2, value3);
                break;
            case "1fv":
                this.gl.vertexAttrib1fv(position, value0);
                break;
            case "2fv":
                this.gl.vertexAttrib2fv(position, value0);
                break;
            case "3fv":
                this.gl.vertexAttrib3fv(position, value0);
                break;
            case "4fv":
                this.gl.vertexAttrib4fv(position, value0);
                break;
            case "4mat":
                this.gl.vertexAttrib4fv(position, value0);
                this.gl.vertexAttrib4fv(position+1, value1);
                this.gl.vertexAttrib4fv(position+2, value2);
                this.gl.vertexAttrib4fv(position+3, value3);
                break;
            default:
                console.warn(`Unsupported attribute type: ${attribute.type}`);
        }

        
    }

}