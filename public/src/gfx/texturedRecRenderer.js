import assetLoader from "../utils/assetLoader.js";
import { rect_fragment_shader_instanced, rect_vertex_shader_instanced } from "./shaderCode.js";
import VAOInstancedDraw from "./vaoInstancedDraw.js";

export default class TexturedRecRenderer{
    constructor(gl,graphicsPipeline){
        this.gl=gl
        this.graphicsPipeline = graphicsPipeline
        this.numAttributes = 16
        this.attributesLineSize = this.numAttributes*4

        const vsTexturedRec = graphicsPipeline.createShader("vsTexturedRec",gl.VERTEX_SHADER,rect_vertex_shader_instanced)
        const fsTexturedRec = graphicsPipeline.createShader("fsTexturedRec",gl.FRAGMENT_SHADER,rect_fragment_shader_instanced)
        const programTexturedRec = graphicsPipeline.createShaderProgram("programTexturedRec",vsTexturedRec,fsTexturedRec)

        this.program = programTexturedRec
        programTexturedRec.setActive()
        programTexturedRec.addUniform("view","matrix4fv")
        programTexturedRec.addUniform("camera","matrix4fv")
        programTexturedRec.addUniform("u_texture","texture")
        programTexturedRec.addUniform("u_atlasScale","2f")

        

        const rectVerticesBuffer = graphicsPipeline.createBuffer(  "rectVertices",
                                                            gl.ARRAY_BUFFER,
                                                            new Float32Array([
                                                                -0.5,0.5,0.03125,0.96878,
                                                                -0.5,-0.5,0.03125,0.03125,
                                                                0.5,0.5,0.96878,0.96878,
                                                                -0.5,-0.5,0.03125,0.03125,
                                                                0.5,0.5,0.96878,0.96878,
                                                                0.5,-0.5,0.96878,0.03125
                                                            ]),
                                                            gl.STATIC_DRAW
                                                            )
        this.rectVerticesBuffer = rectVerticesBuffer
        const rectAttributesBuffer = this.createBuffer("rectAttributes",gl.STATIC_DRAW,1)
        this.vertexArray = this.createAttributeVao("vaTexturedRec",rectAttributesBuffer)
        
        graphicsPipeline.createTexture("textureAtlas",assetLoader.getImage("tileSheet"),gl.TEXTURE_2D, 0, [  {name:gl.TEXTURE_WRAP_S, value:gl.CLAMP_TO_EDGE},
                                                                                        {name:gl.TEXTURE_WRAP_T, value:gl.CLAMP_TO_EDGE},
                                                                                        {name:gl.TEXTURE_MIN_FILTER, value:gl.NEAREST},
                                                                                        {name:gl.TEXTURE_MAG_FILTER, value:gl.NEAREST},
        ])
    }

    createBuffer(name,access,size){
        return this.graphicsPipeline.createBuffer(     
            name,
            this.gl.ARRAY_BUFFER,
            new Float32Array(this.numAttributes*size),
            access
        )
    }

    createAttributeVao(name,attributeBuffer){
        const gl = this.gl
        const id = this.program.id
        const lineSizeAttributes = this.attributesLineSize
        const graphicsPipeline = this.graphicsPipeline
        const rectVerticesBuffer = this.rectVerticesBuffer
        const vao = graphicsPipeline.createVertexArray(name)
        vao.setVertexAttribute( gl.getAttribLocation(id, "a_position"),
                                    graphicsPipeline.createVertexAttribute("rectVertices",rectVerticesBuffer,2,gl.FLOAT,false,16,0,"2f"))
        vao.setVertexAttribute( gl.getAttribLocation(id, "a_texCoord"), 
                                    graphicsPipeline.createVertexAttribute("rectTexCoods",rectVerticesBuffer,2,gl.FLOAT,false,16,8,"2f"))
        vao.setVertexAttribute( gl.getAttribLocation(id, "a_offset"), 
                                    graphicsPipeline.createVertexAttribute("rectOffset",attributeBuffer,3,gl.FLOAT,false,lineSizeAttributes,0,"3f",1))
        vao.setVertexAttribute( gl.getAttribLocation(id, "a_scale"), 
                                    graphicsPipeline.createVertexAttribute("rectScale",attributeBuffer,2,gl.FLOAT,false,lineSizeAttributes,12,"2f",1))
        vao.setVertexAttribute( gl.getAttribLocation(id, "a_texIndex"), 
                                    graphicsPipeline.createVertexAttribute("rectTexIndex",attributeBuffer,2,gl.FLOAT,false,lineSizeAttributes,20,"2f",1))
        vao.setVertexAttribute( gl.getAttribLocation(id, "a_whiteSwap"), 
                                    graphicsPipeline.createVertexAttribute("rectWhiteSwap",attributeBuffer,4,gl.FLOAT,false,lineSizeAttributes,28,"4f",1))
        vao.setVertexAttribute( gl.getAttribLocation(id, "a_blackSwap"), 
                                    graphicsPipeline.createVertexAttribute("rectBlackSwap",attributeBuffer,4,gl.FLOAT,false,lineSizeAttributes,44,"4f",1))
        vao.setVertexAttribute( gl.getAttribLocation(id, "a_rotation"), 
                                    graphicsPipeline.createVertexAttribute("rectRotation",attributeBuffer,1,gl.FLOAT,false,lineSizeAttributes,60,"1f",1))
        
        return vao
    }

    createVAOInstancedDraw(name,buffer,vao){
        const vaoInstancedDraw = new VAOInstancedDraw(name,this.attributesLineSize,buffer,vao)
        return vaoInstancedDraw
    }

    addAttributeLine(vaoInstancedDraw,xCoord,yCoord,zCoord,scaleX,scaleY,angle,textureX,textureY,wr=1,wg=1,wb=1,wa=1,br=0,bg=0,bb=0,ba=1){
        vaoInstancedDraw.setValue(0,xCoord)
        vaoInstancedDraw.setValue(1,yCoord)
        vaoInstancedDraw.setValue(2,zCoord)

        vaoInstancedDraw.setValue(3,scaleX)
        vaoInstancedDraw.setValue(4,scaleY)

        vaoInstancedDraw.setValue(5,textureX)
        vaoInstancedDraw.setValue(6,textureY)

        vaoInstancedDraw.setValue(7,wr)
        vaoInstancedDraw.setValue(8,wg)
        vaoInstancedDraw.setValue(9,wb)
        vaoInstancedDraw.setValue(10,wa)

        vaoInstancedDraw.setValue(11,br)
        vaoInstancedDraw.setValue(12,bg)
        vaoInstancedDraw.setValue(13,bb)
        vaoInstancedDraw.setValue(14,ba)

        vaoInstancedDraw.setValue(15,angle)
        vaoInstancedDraw.nextLine()
    }

    setProgramActive(viewMatrix,cameraMatrix){
        const program = this.program
        program.setActive()
        program.setUniform("view",viewMatrix)
        program.setUniform("camera",cameraMatrix)
        program.setUniform("u_texture",0)
        program.setUniform("u_atlasScale",1/8,1/8)
    }

    setSingleDrawTexturedRec(){
        const vertexArray = this.vertexArray
        vertexArray.bind()
        vertexArray.disableAttributeByName("rectOffset")
        vertexArray.disableAttributeByName("rectScale")
        vertexArray.disableAttributeByName("rectTexIndex")
        vertexArray.disableAttributeByName("rectWhiteSwap")
        vertexArray.disableAttributeByName("rectBlackSwap")
        vertexArray.disableAttributeByName("rectRotation")
    }

    setInstancedDrawTexturedRec(vaoInstancedDraw){
        this.program.setActive()
        const vao = vaoInstancedDraw.vao
        vao.bind()
        vao.enableAttributeByName("rectOffset")
        vao.enableAttributeByName("rectScale")
        vao.enableAttributeByName("rectTexIndex")
        vao.enableAttributeByName("rectWhiteSwap")
        vao.enableAttributeByName("rectBlackSwap")
        vao.enableAttributeByName("rectRotation")
    }

    drawTexturedRec(xCoord,yCoord,zCoord,scaleX,scaleY,angle,textureX,textureY,wr=1,wg=1,wb=1,wa=1,br=0,bg=0,bb=0,ba=1){
        const gl = this.gl
        const vertexArray = this.vertexArray
        vertexArray.setAttributeConstant("rectOffset",xCoord,yCoord,zCoord)
        vertexArray.setAttributeConstant("rectScale",scaleX,scaleY)
        vertexArray.setAttributeConstant("rectTexIndex",textureX,textureY)
        vertexArray.setAttributeConstant("rectWhiteSwap",wr,wg,wb,wa)
        vertexArray.setAttributeConstant("rectBlackSwap",br,bg,bb,ba)
        vertexArray.setAttributeConstant("rectRotation",angle)
        gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    

    drawTexturedRecInstanced(vao,numInstances){
        const gl = this.gl
        vao.bind()
        gl.drawArrays(gl.TRIANGLES, 0, numInstances)
    }

    setViewMatrix(viewMatrix){
        this.program.setUniform("view",viewMatrix)
    }

    setCameraMatrix(cameraMatrix){
        this.program.setUniform("camera",cameraMatrix)
    }

    setTextureUnit(unit){
        this.program.setUniform("u_texture",unit)
    }

    setAtlasScale(scaleX,scaleY){
        this.program.setUniform("u_atlasScale",scaleX,scaleY)
    }
}