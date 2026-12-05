class RingBuffer {
	constructor(size,defaultValue) {
		if (!Number.isInteger(size) || size <= 0) {
			throw new RangeError('Ring buffer size must be a positive integer');
		}

		this.size = size;
		this.buffer = new Array(size).fill(defaultValue);
	
	}

	get(index) {
		return this.buffer[this.normalizeIndex(index)];
	}

	set(index, value) {
		this.buffer[this.normalizeIndex(index)] = value;
		return this;
	}

	normalizeIndex(index) {
		return ((index % this.size) + this.size) % this.size;
	}
}

export default RingBuffer;
