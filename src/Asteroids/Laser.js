class Laser{

	constructor(startX,startY,startingDirection,size,damage,color=red){
		this.startX=startX;
        this.startY=startY;
        this.startingDirection = startingDirection;
        this.size=size;
        this.damage=damage;
        this.color = color;

        this.ticksAlive = 0;
        this.ticksToLive = 1;
        // this.sound = Sounds.get("laser.mp3");
        this.clankSound = Sounds.get("clank.mp3");

	}

	//Override
	doOnAdd(){
		this.world.addEventListener(this,'drawCanvas',this.drawCanvas,this.world.priorities['Projectile']);
        this.world.addEventListener(this,'tick',this.tick);

        // this.sound.currentTime = 0;
        // this.sound.play();

        this.calculateCollisionInfo();

        if(this.finalTarget!=null){
            if(this.finalTarget.isPrime){
                // this.clankSound.currentTime = 0;
                // this.clankSound.play();
            }else{
                this.finalTarget.damage(this.damage);
            }
        }
    }
    doOnDelete(){
    }

    //calculates this.path (includes edge of map)
    //and this.finalTarget
    calculateCollisionInfo(){
        this.path = [[this.startX,this.startY]];
        let currentDirection = this.startingDirection;
        let currentCollisionInfo = CollisionChecker.getLineCollisionInfo([this.startX,this.startY],[Math.cos(currentDirection),Math.sin(currentDirection)]);
        while(currentCollisionInfo!=null && currentCollisionInfo.asteroid.isPrime){
            this.path.push([currentCollisionInfo.collisionPoint[0],currentCollisionInfo.collisionPoint[1]]);
            let asteroid = currentCollisionInfo.asteroid;
            currentDirection = Laser.reflectDirection(currentDirection,[asteroid.x,asteroid.y],currentCollisionInfo.collisionPoint)
            currentCollisionInfo = CollisionChecker.getLineCollisionInfo(this.path[this.path.length-1],[Math.cos(currentDirection),Math.sin(currentDirection)],undefined,currentCollisionInfo.asteroid);
        }

        if(currentCollisionInfo==null){
            let camera = this.world.camera;
            let lastLaunchPoint = this.path[this.path.length-1];
            let length = Math.max(camera.canvasWidth,camera.canvasHeight)*2;//arbatrary length beyond the screen to not bother calculating the exact edge of the screen
            let lastPointOffScreen = [lastLaunchPoint[0]+length*Math.cos(currentDirection),lastLaunchPoint[1]+length*Math.sin(currentDirection)];
            this.path.push(lastPointOffScreen);
            this.finalTarget = null;
        }else{
            this.path.push([currentCollisionInfo.collisionPoint[0],currentCollisionInfo.collisionPoint[1]]);
            this.finalTarget = currentCollisionInfo.asteroid;
        }
    }

    static reflectDirection(rayDirection,circleCenter,hitPoint){
        let rayNormalVector = [Math.cos(rayDirection),Math.sin(rayDirection)];
        let circleNormalVector = LA.subtractVectors(hitPoint,circleCenter);
        LA.normalize(circleNormalVector);
        //dout = din-2(din dot N)N (vectors)
        let dot = LA.dotProduct(rayNormalVector,circleNormalVector);
        let rightSide = LA.scaleVector(2*dot,circleNormalVector);
        let rayReflected = LA.subtractVectors(rayNormalVector,rightSide);
        return Math.atan2(rayReflected[1],rayReflected[0]);
    }

    tick(){
        
        if(this.ticksAlive>this.ticksToLive){
            this.world.delete(this);
        }
        
        this.ticksAlive++;
    }


	drawCanvas(ctx){
        ctx.strokeStyle = this.color;
        ctx.lineWidth = this.size;
        
        for(let i=0;i<this.path.length-1;i++){
            let startPoint = this.path[i];
            let endPoint = this.path[i+1];
            CtxAlgs.drawLine(startPoint[0],startPoint[1],endPoint[0],endPoint[1],ctx);
        }
        
	}

    toString(){
        return "Laser";
    }

}