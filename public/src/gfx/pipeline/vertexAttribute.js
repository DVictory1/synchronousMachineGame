export default class VertexAttribute{
    constructor(gl,name,buffer,size,dataType,normalise,stride,offset,type,instanceDivisor=0){
        this.gl = gl
        this.name = name
        this.buffer = buffer
        this.size = size
        this.dataType = dataType
        this.normalise = normalise
        this.stride = stride
        this.offset = offset
        this.type=type
        this.instanceDivisor = instanceDivisor
    }

    set(position){
        this.buffer.bind()
        this.gl.enableVertexAttribArray(position)
        this.gl.vertexAttribPointer(
                position,
                this.size,
                this.dataType,
                this.normalise,
                this.stride,
                this.offset
            )
        this.gl.vertexAttribDivisor(position,this.instanceDivisor)
    }

    get(position){
        const gl = this.gl
        return{
            enabled:gl.getVertexAttrib(position, gl.VERTEX_ATTRIB_ARRAY_ENABLED),
            buffer:gl.getVertexAttrib(position, gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
            size:gl.getVertexAttrib(position, gl.VERTEX_ATTRIB_ARRAY_SIZE),
            type:gl.getVertexAttrib(position, gl.VERTEX_ATTRIB_ARRAY_TYPE),
            stride:gl.getVertexAttrib(position, gl.VERTEX_ATTRIB_ARRAY_STRIDE),
            default:gl.getVertexAttrib(position, gl.CURRENT_VERTEX_ATTRIB),
            divisor:gl.getVertexAttrib(position, gl.VERTEX_ATTRIB_ARRAY_DIVISOR)
        }
    }
}