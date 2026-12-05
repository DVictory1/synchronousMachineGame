export default class Shader{
    constructor(gl,name,type, source) {
        this.name = name
        this.type = type
        this.source = source
		this.id = gl.createShader(type);
		this.gl=gl
		gl.shaderSource(this.id, source);
		gl.compileShader(this.id);
		const success = gl.getShaderParameter(this.id, gl.COMPILE_STATUS);
		if (!success) {
			throw new Error(gl.getShaderInfoLog(this.id))
		}
	}
}