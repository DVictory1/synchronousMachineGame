import VertexAttribute from "./vertexAttribute.js"
import Buffer from "./buffer.js"
import VertexArray from "./vertexArray.js"
import Shader from "./shader.js"
import ShaderProgram from "./shaderProgram.js"
import Texture from "./texture.js"

export default class GraphicsPipelineManager{
    constructor(gl){
        this.gl = gl
        this.allBuffers = new Map()
        this.allVertexAttributes = new Map()
        this.allShaders = new Map()
        this.allShaderPrograms = new Map()
        this.allVertexArrays = new Map()
        this.allTextures = new Map()
    }
    

    setContext(glContext){
        this.gl = glContext
    }

    /**
     * Create a new Buffer, register it in the global buffer registry, and return it.
     *
     * Constructs a Buffer instance using the provided name, binding, initial data and access/usage flags,
     * stores the instance in the `allBuffers` map keyed by `name`, and returns the created Buffer.
     *
     * @param {string} name - Unique identifier for the buffer within the pipeline.
     * @param {number|GLenum} binding - Binding point or target for the buffer (e.g. ARRAY_BUFFER, UNIFORM_BUFFER).
     * @param {ArrayBuffer|ArrayBufferView|null} data - Initial data to upload into the buffer. Use `null` to allocate without initializing.
     * @param {string|number|GLenum} access - Access or usage hint for the buffer (e.g. STATIC_DRAW, DYNAMIC_DRAW).
     * @returns {Buffer} The created Buffer instance registered in `allBuffers`.
     */
    createBuffer(name, binding, data, access){
        const buffer = new Buffer(this.gl,name, binding, data, access)
        this.allBuffers.set(name,buffer)
        return buffer
    }

    getBuffer(name){
        return this.allBuffers.get(name)
    }

    createTexture(name, image, binding, textureUnit=0, parameters=undefined){
        const texture = new Texture(this.gl, name, image, binding, textureUnit, parameters)
        this.allTextures.set(name,texture)
        return texture
    }

    getTexture(name){
        return this.allTextures.get(name)
    }

    createVertexAttribute(name,buffer,numVertices,dataType,normalise,stride,offset,type,instanceDivisor=0){
        const vertexAttributeObject = new VertexAttribute(this.gl,name,buffer,numVertices,dataType,normalise,stride,offset,type,instanceDivisor)
        this.allVertexAttributes.set(name,vertexAttributeObject)
        return vertexAttributeObject
    }

    createVertexArray(name){
        const vertexArray = new VertexArray(this.gl,name)
        this.allVertexArrays.set(name,vertexArray)
        return vertexArray
    }

    getVertexArray(name){
        return this.allVertexArrays.get(name)
    }

    createShader(name, type, source){
        const shader = new Shader(this.gl,name, type, source)
        this.allShaders.set(name,shader)
        return shader
    }

    getShader(name){
        return this.allShaders.get(name)
    }

    createShaderProgram(name, vertShader, fragShader) {
        const program = new ShaderProgram(this.gl,name, vertShader, fragShader)
        this.allShaderPrograms.set(name,program)
        return program
    }

    getShaderProgram(name){
        return this.allShaderPrograms.get(name)
    }
}



