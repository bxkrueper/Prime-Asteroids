class Laser{

	constructor(startX,startY,direction,size,damage,color=red){
		this.startX=startX;
        this.startY=startY;
        this.direction = direction;
        this.size=size;
        this.damage=damage;
        this.color = color;

        this.ticksAlive = 0;
        this.ticksToLive = 2;
	}

	//Override
	doOnAdd(){
		this.world.addEventListener(this,'drawCanvas',this.drawCanvas,this.world.priorities['Projectile']);
        this.world.addEventListener(this,'tick',this.tick);

        this.collisionInfo = CollisionChecker.getLineCollisionInfo([this.startX,this.startY],[Math.cos(this.direction),Math.sin(this.direction)]);
        if(this.collisionInfo==null){
            let camera = this.world.camera;
            this.target = null;
            let length = Math.max(camera.canvasWidth,camera.canvasHeight)*2;
            this.endX = this.startX+length*Math.cos(this.direction);
            this.endY = this.startY+length*Math.sin(this.direction);
        }else{
            this.target = this.collisionInfo.asteroid;
            this.endX = this.collisionInfo.collisionPoint[0];
            this.endY = this.collisionInfo.collisionPoint[1];

            if(!this.target.isPrime){
                this.target.damage(this.damage);
            }
            
        }
        
        
    }
    doOnDelete(){
    }

    tick(){
        
        if(this.ticksAlive>this.ticksToLive){
            this.world.delete(this);
        }
        
        this.ticksAlive++;
    }


	drawCanvas(ctx){
        ctx.strokeStyle = this.color;
        ctx.lineWidth = this.size;;
        
        CtxAlgs.drawLine(this.startX,this.startY,this.endX,this.endY,ctx);
        
	}

    toString(){
        return "Laser";
    }

}