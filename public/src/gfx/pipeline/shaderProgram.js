import Uniform from "./uniform.js"

export default class ShaderProgram{
    constructor(gl, name, vertShader, fragShader) {
        this.gl = gl
        this.name = name
        this.vertShader = vertShader
        this.fragShader = fragShader
        this.allUniforms = new Map()
        this.id = gl.createProgram();
        gl.attachShader(this.id, vertShader.id);
        gl.attachShader(this.id, fragShader.id);
        gl.linkProgram(this.id);
        const success = gl.getProgramParameter(this.id, gl.LINK_STATUS);
        if (!success) {
            const text = gl.getProgramInfoLog(this.id)
            gl.deleteProgram(this.id);
            throw new Error(text)
        }
    }

    addUniform(name,type){
        this.setActive()
        this.allUniforms.set(name,new Uniform(this.gl,name,this.id,type))
    }

    setUniform(name,value0,value1=0,value2=0,value3=0){
        this.setActive()
        const uniform = this.allUniforms.get(name)
        if(uniform !== undefined){
            switch (uniform.type) {
                case "matrix2fv":
                    this.gl.uniformMatrix2fv(uniform.id, false, value0);
                    break;
                case "matrix3fv":
                    this.gl.uniformMatrix3fv(uniform.id, false, value0);
                    break;
                case "matrix4fv":
                    this.gl.uniformMatrix4fv(uniform.id, false, value0);
                    break;
                case "1f":
                    this.gl.uniform1f(uniform.id, value0);
                    break;
                case "2f":
                    this.gl.uniform2f(uniform.id, value0, value1);
                    break;
                case "3f":
                    this.gl.uniform3f(uniform.id, value0, value1, value2);
                    break;
                case "4f":
                    this.gl.uniform4f(uniform.id, value0, value1, value2, value3);
                    break;
                case "1i":
                    this.gl.uniform1i(uniform.id, value0);
                    break;
                case "2i":
                    this.gl.uniform2i(uniform.id, value0, value1);
                    break;
                case "3i":
                    this.gl.uniform3i(uniform.id, value0, value1, value2);
                    break;
                case "4i":
                    this.gl.uniform4i(uniform.id, value0, value1, value2, value3);
                    break;
                case "1fv":
                    this.gl.uniform1fv(uniform.id, value0);
                    break;
                case "2fv":
                    this.gl.uniform2fv(uniform.id, value0);
                    break;
                case "3fv":
                    this.gl.uniform3fv(uniform.id, value0);
                    break;
                case "4fv":
                    this.gl.uniform4fv(uniform.id, value0);
                    break;
                case "1iv":
                    this.gl.uniform1iv(uniform.id, value0);
                    break;
                case "2iv":
                    this.gl.uniform2iv(uniform.id, value0);
                    break;
                case "3iv":
                    this.gl.uniform3iv(uniform.id, value0);
                    break;
                case "4iv":
                    this.gl.uniform4iv(uniform.id, value0);
                    break;
                case "texture":
                    this.gl.uniform1i(uniform.id, value0);
                    break;
                default:
                    console.warn(`Unknown uniform type: ${uniform.type}`);
            }

            
        }else{
            throw new error(`Uniform ${name} undefined for shader program ${this.name}`)
        }
    }

    getUniform(name){
        this.setActive()
        return this.allUniforms.get(name).getData()

    }

    setActive(){
        this.gl.useProgram(this.id)
    }
}