export default class Buffer {
	constructor(gl, name, binding, data, access) {
		this.gl = gl;
        this.name = name
		this.binding = binding;
		this.data = data;
		this.access = access;
		this.id = gl.createBuffer();
		gl.bindBuffer(binding, this.id);
		gl.bufferData(binding, data, access);
	}

    bind(){
        this.gl.bindBuffer(this.binding, this.id);
    }

	bufferData(data, access = this.access){
		this.data = data
		this.access = access
		this.bind()
		this.gl.bufferData(this.binding, data, access);
	}

	bufferSubData(offset,data){
		for(let i = 0; i < data.length; i++){
			this.data[offset+i] = data[i]
		}
		this.bind()
		this.gl.bufferSubData(this.binding, offset, data);
	}

	getData() {
		const gl = this.gl;
		this.bind()
		let result;
		if (this.data instanceof Float32Array) {
			result = new Float32Array(this.data.length);
		} else if (this.data instanceof Uint16Array) {
			result = new Uint16Array(this.data.length);
		} else if (this.data instanceof Uint32Array) {
			result = new Uint32Array(this.data.length);
		} else if (this.data instanceof Int32Array) {
			result = new Int32Array(this.data.length);
		} else if (this.data instanceof Int16Array) {
			result = new Int16Array(this.data.length);
		} else if (this.data instanceof Uint8Array) {
			result = new Uint8Array(this.data.length);
		} else if (this.data instanceof Int8Array) {
			result = new Int8Array(this.data.length);
		} else {
			throw new Error("Unsupported buffer data type");
		}
		gl.getBufferSubData(this.binding, 0, result);
		return result;
	}
}