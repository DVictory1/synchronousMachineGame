/** Common, dependency-free math helpers for games. */
export default class GameMath {
	static clamp(value, min, max) {
		return Math.min(Math.max(value, min), max);
	}

	static lerp(start, end, t) {
		return start + (end - start) * t;
	}

	static inverseLerp(start, end, value) {
		return start === end ? 0 : (value - start) / (end - start);
	}

	static remap(value, inMin, inMax, outMin, outMax, shouldClamp = false) {
		let t = this.inverseLerp(inMin, inMax, value);
		if (shouldClamp) t = this.clamp(t, 0, 1);
		return this.lerp(outMin, outMax, t);
	}

	static smoothStep(edge0, edge1, value) {
		const t = this.clamp(this.inverseLerp(edge0, edge1, value), 0, 1);
		return t * t * (3 - 2 * t);
	}

	static smoothStepBetween(edgeX0, edgeX1, edgeY0, edgeY1, value) {
		const t = this.smoothStep(edgeX0, edgeX1, value);
		return this.lerp(edgeY0, edgeY1, t);
    }
    

	static smootherStep(edge0, edge1, value) {
		const t = this.clamp(this.inverseLerp(edge0, edge1, value), 0, 1);
		return t * t * t * (t * (t * 6 - 15) + 10);
	}

	static moveTowards(current, target, maxDelta) {
		const delta = target - current;
		if (Math.abs(delta) <= maxDelta) return target;
		return current + Math.sign(delta) * maxDelta;
	}

	static distance2D(x1, y1, x2, y2) {
		return Math.hypot(x2 - x1, y2 - y1);
	}

	static distance3D(x1, y1, z1, x2, y2, z2) {
		return Math.hypot(x2 - x1, y2 - y1, z2 - z1);
	}

	static normalize2D(x, y) {
		const length = Math.hypot(x, y);
		return length === 0 ? { x: 0, y: 0 } : { x: x / length, y: y / length };
	}

	static randomRange(min, max) {
		return min + Math.random() * (max - min);
	}

	static randomInt(min, max) {
		return Math.floor(this.randomRange(min, max + 1));
	}

	static degToRad(degrees) {
		return (degrees * Math.PI) / 180;
	}

	static radToDeg(radians) {
		return (radians * 180) / Math.PI;
	}

	static wrap(value, min, max) {
		const range = max - min;
		if (range === 0) return min;
		return ((((value - min) % range) + range) % range) + min;
	}
}
