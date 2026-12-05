export default class CollisionDetector{
	static isPointInRectangle(x, y, rectangleX, rectangleY, width, height) {
		const halfWidth = width / 2;
		const halfHeight = height / 2;
		return x >= rectangleX - halfWidth &&
			x <= rectangleX + halfWidth &&
			y >= rectangleY - halfHeight &&
			y <= rectangleY + halfHeight;
	}

	static isPointInQuadrilateral(x, y, x1, y1, x2, y2, x3, y3, x4, y4) {
		let isInside = false;

		for (let i = 0; i < 4; i++) {
			const xi = i === 0 ? x1 : i === 1 ? x2 : i === 2 ? x3 : x4;
			const yi = i === 0 ? y1 : i === 1 ? y2 : i === 2 ? y3 : y4;
			const j = i === 0 ? 3 : i - 1;
			const xj = j === 0 ? x1 : j === 1 ? x2 : j === 2 ? x3 : x4;
			const yj = j === 0 ? y1 : j === 1 ? y2 : j === 2 ? y3 : y4;
			const cross = (x - xi) * (yj - yi) - (y - yi) * (xj - xi);

			if (cross === 0 &&
				x >= Math.min(xi, xj) && x <= Math.max(xi, xj) &&
				y >= Math.min(yi, yj) && y <= Math.max(yi, yj)) {
				return true;
			}

			if ((yi > y) !== (yj > y) &&
				x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
				isInside = !isInside;
			}
		}

		return isInside;
	}
}