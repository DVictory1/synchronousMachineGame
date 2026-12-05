export default class Uniform{
	constructor(gl, name, programId, type) {
		this.gl = gl;
        this.type = type;
		this.programId = programId;
		this.id = gl.getUniformLocation(programId, name);
		this.name = name;
	}

	getData() {
		return this.gl.getUniform(this.programId, this.id);
	}
}