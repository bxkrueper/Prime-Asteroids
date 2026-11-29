class BasicProjectile{
    static DEFAULT_SPEED = 50;
    static DEFAULT_SIZE = 15;
    static DEFAULT_EXPLOSION_SIZE = 40;
    static DEFAULT_EXPLOSION_DAMAGE = 40;

	constructor(x,y,vx,vy,size,explosionSize,explosionDamage){
		this.x=x;
        this.y=y;
        this.vx=vx;
        this.vy=vy;
        this.size=size;//radius
        this.explosionSize = explosionSize;
        this.explosionDamage = explosionDamage;

        this.prevX = this.x;
        this.prevY = this.y-0.1;
        this.speed = Math.hypot(vx,vy);
        this.picture = Images.get('missile.png');
	}

	//Override
	doOnAdd(){
		this.world.addEventListener(this,'drawCanvas',this.drawCanvas,this.world.priorities['Projectile']);
        this.world.addEventListener(this,'tick',this.tick);
        // this.world.addEventListener(this,'doOnWorldViewSet',this.recalculate);
        // this.world.addEventListener(this,'mouseButtonDown',this.mouseButtonDown);
        // this.world.addEventListener(this,'mouseMoved',this.mouseMoved);
        // this.world.addEventListener(this,'resize_canvas',this.resize_canvas);

	}
    doOnDelete(){
    }

    tick(){
        this.prevX = this.x;
        this.prevY = this.y;
        this.x += this.vx;
        this.y += this.vy;
        let numExhast = 3;
        for(let i=0;i<numExhast;i++){
            let exhast = new Exhast(this.prevX+this.vx*i/numExhast,this.prevY+this.vy*i/numExhast);
            this.world.add(exhast);
        }
        

        let collisionInfo = this.findCollisionInfo();
        if(collisionInfo!=null){
            this.x = collisionInfo.collisionPoint[0];
            this.y = collisionInfo.collisionPoint[1];
            this.detonate();
        }else{//try findAsteroidsInRadius
            let asteroidsInRadius = CollisionChecker.findAsteroidsInRadius(this.x,this.y,this.size);
            if(asteroidsInRadius.length>0) this.detonate();
        }
        

        if(this.outOfBounds()){
            this.world.delete(this);
        }
    }
    detonate(){
        this.world.delete(this);
        this.world.add(new Explosion(this.x,this.y,this.explosionSize,this.explosionDamage));
    }

    //find make 2 line segments from the sides of the previous frame and following the velocity. Test for collisions with them.
    findCollisionInfo(){
        let perpDirection = [this.vy,-this.vx];
        LA.normalize(perpDirection);
        let rightSidePoint = [this.prevX+this.size*perpDirection[0],this.prevY+this.size*perpDirection[1]];
        let leftSidePoint =  [this.prevX-this.size*perpDirection[0],this.prevY-this.size*perpDirection[1]];
        let directionVect = [this.vx,this.vy];
        LA.normalize(directionVect);
        let rightCollisionInfo = CollisionChecker.getLineCollisionInfo(rightSidePoint,directionVect,this.speed);
        let leftCollisionInfo = CollisionChecker.getLineCollisionInfo(leftSidePoint,directionVect,this.speed);

        if(rightCollisionInfo==null && leftCollisionInfo==null){
            return null;
        }
        if(rightCollisionInfo!=null && leftCollisionInfo!=null){
            let infoToUse = rightCollisionInfo.distance<leftCollisionInfo.distance?rightCollisionInfo:leftCollisionInfo;
            return infoToUse;
        }
        if(rightCollisionInfo!=null) return rightCollisionInfo;
        return leftCollisionInfo;
    }

    outOfBounds(){
        let camera = this.world.camera;
        return this.x<-10 || this.x>camera.canvasWidth+10 || this.y<-10 || this.y>camera.canvasHeight+10;
    }

	drawCanvas(ctx){
        ctx.save(); 
        Images.drawRotated(this.picture,this.x,this.y,this.size*2,this.size*2,Math.atan2(this.vy,this.vx)+Math.PI/2,ctx);
        ctx.restore();
        // ctx.fillStyle = 'grey';
        // CtxAlgs.point(this.x,this.y,this.size,ctx);

        // let perpDirection = [this.vy,-this.vx];
        // LA.normalize(perpDirection);
        // let rightSidePoint = [this.prevX+this.size*perpDirection[0],this.prevY+this.size*perpDirection[1]];
        // let leftSidePoint =  [this.prevX-this.size*perpDirection[0],this.prevY-this.size*perpDirection[1]];
        // let directionVect = [this.vx,this.vy];
        // ctx.strokeStyle = 'white';
        // ctx.lineWidth = 3;
        // CtxAlgs.drawLine(rightSidePoint[0],rightSidePoint[1],rightSidePoint[0]+directionVect[0],rightSidePoint[1]+directionVect[1],ctx);
        // CtxAlgs.drawLine(leftSidePoint[0],leftSidePoint[1],leftSidePoint[0]+directionVect[0],leftSidePoint[1]+directionVect[1],ctx);
	}

    toString(){
        return "Basic Projectile";
    }

}