export default class Camera
{
	
	constructor(l=-1, r=1, b=-1, t=1, n=-1, f=1)
	{	
		this.cameraMatrix = new Float32Array([	
												1,0,0,0,
												0,1,0,0,
												0,0,1,0,
												0,0,0,1
		]);	
		this.rMax = r+1000
		this.lMax = l-1000
		this.tMax = t+1000
		this.bMax = b-1000

		this.minWidth = 1

		this.setCameraOrthoMatrix(l,r,b,t,n,f)
	}

	getZoom(){
		return this.zoomFactor
	}

	move(deltaX,deltaY){
		this.setPosition(this.x+deltaX,this.y+deltaY)
	}

	setPosition(x,y){
		this.x = x
		this.y = y
		const horizontalStep = this.width/2
		const verticalStep = this.height/2
		this.r = x+horizontalStep
		this.l = x-horizontalStep
		this.t = y+verticalStep
		this.b = y-verticalStep
		this.checkOverShoot()
		this.updateMatrix()
	}

	zoom(step){
		this.setZoom(this.zoomFactor+step)
	}

	setZoom(zoom){
		const targetWidth = this.referenceZoomWidth * (1/zoom)
		this.setWidth(targetWidth)
	}

	widen(deltaWidth){
		this.setWidth(this.width+deltaWidth)
	}

	setWidth(width){
		const growth = width-this.width
		this.r += growth/2
		this.l -= growth/2
		this.adjustHeightToAspectRatio()
		this.updateDimensions()

		//adjust zoom
		if(this.width > this.rMax - this.lMax){
			this.l=this.lMax
			this.r=this.rMax
			this.adjustHeightToAspectRatio()
			this.updateDimensions()
		}else if(this.width < this.minWidth){
			this.widen(this.minWidth - this.width)
		}

		if(this.height > this.tMax - this.bMax){
			this.t=this.tMax
			this.b=this.bMax
			this.adjustWidthToAspectRatio()
			this.updateDimensions()
		}

		this.checkOverShoot()
		this.updateMatrix()
	}

	setMaxLimits(rMax,lMax,tMax,bMax){
		if(this.rMax-this.lMax <= this.minWidth){
			throw new Error("Max camera width cannot be less than the minimum width")
		}

		this.rMax=rMax
		this.lMax=lMax
		this.tMax=tMax
		this.bMax=bMax

		
	}

	setMinWidth(minWidth){
		this.minWidth = minWidth
	}

	setAspectRatio(ar){
		this.ar = ar
	}

	adjustHeightToAspectRatio(){
		const verticalAdjustment = ((this.r-this.l)/this.ar)-(this.t-this.b)
		this.t += verticalAdjustment/2
		this.b -= verticalAdjustment/2
	}

	adjustWidthToAspectRatio(){
		const horizontalAdjustment = ((this.t-this.b)*this.ar)-(this.r-this.l)
		this.r += horizontalAdjustment/2
		this.l -= horizontalAdjustment/2
	}


	getCameraMatrix(){
		return this.cameraMatrix
	}
	
	checkOverShoot(){
		const rightOverShoot = this.r - this.rMax
		const leftOverShoot =  this.l - this.lMax
		const topOverShoot = this.t - this.tMax
		const bottomOverShoot = this.b - this.bMax
		if(rightOverShoot > 0){
			this.move(-1*rightOverShoot,0)
		}
		if(leftOverShoot < 0){
			this.move(-1*leftOverShoot,0)
		}
		if(topOverShoot > 0){
			this.move(0,-1*topOverShoot)
		}
		if(bottomOverShoot < 0){
			this.move(0,-1*bottomOverShoot)
		}
	}

	updateDimensions(){
		this.width = this.r-this.l;
		this.height = this.t-this.b;  
		this.depth = this.f-this.n;
		this.zoomFactor = this.referenceZoomWidth/this.width
	}

	updateMatrix(){
		this.cameraMatrix[0] = 2/this.width
		this.cameraMatrix[5] = 2/this.height
		this.cameraMatrix[10] = -2/this.depth
		this.cameraMatrix[12] = -1*(this.r+this.l)/this.width
		this.cameraMatrix[13] = -1*(this.t+this.b)/this.height
		this.cameraMatrix[14] = -1*(this.f+this.n)/this.depth
	}

	normalisedToWorldX(coordinate){
		return this.l + coordinate * this.width
	}

	normalisedToWorldY(coordinate){
		return this.b + coordinate * this.height
	}

	fit(width,height){
		this.setWidth(Math.max(width,height*this.ar))
	}

	setCameraOrthoMatrix(l,r,b,t,n,f){
		this.l = l
		this.r = r
		this.b = b
		this.t = t
		this.n = n
		this.f = f
		this.x = (r+l)/2
		this.y = (t+b)/2
		this.zoomFactor = 1
		this.referenceZoomWidth = r-l
		this.setAspectRatio((r-l)/(t-b))
		this.updateDimensions()
		this.updateMatrix()
	}

	
	
}