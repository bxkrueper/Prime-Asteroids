class Cannon{

	constructor(){
        this.direction = -3*Math.PI/2;
        this.length = 100;
        this.fireCooldown = 8;
        this.collisionInfo = null;
	}

	//Override
	doOnAdd(){
		this.world.addEventListener(this,'drawCanvas',this.drawCanvas,this.world.priorities['Cannon']);
        this.world.addEventListener(this,'tick',this.tick);
        this.world.addEventListener(this,'doOnWorldViewSet',this.setPosition);
        this.world.addEventListener(this,'mouseButtonDown',this.mouseButtonDown);
        this.world.addEventListener(this,'mouseMoved',this.mouseMoved);
        // this.world.addEventListener(this,'resize_canvas',this.resize_canvas);

        this.timeSinceLastFire = 10000;

	}
    doOnDelete(){
    }
    setPosition(){
        this.x = this.world.camera.canvasWidth/2;
        this.y = this.world.camera.canvasHeight;
    }

    tick(){
        this.updateLineCollisionInfo();

        if(this.world.worldView.currentButtonDown!='none'){
            this.giveFireCommand();
        }

        this.timeSinceLastFire += 1;
    }
    mouseButtonDown(buttonType){
        this.giveFireCommand();
        for(let i=0;i<100;i++){
            console.log(MyMath.randomNorm(5,1,4.5,5.5));
        }
        
    }
    mouseMoved(){
        this.updateDirection();
        
    }
    updateDirection(){
        let camera = this.world.camera;
        this.direction = MyMath.findAngleFromTo(this.x,this.y,this.world.worldView.currentXCanvas,this.world.worldView.currentYCanvas);
        this.cannonEndX = this.x+this.length*Math.cos(this.direction);
        this.cannonEndY = this.y+this.length*Math.sin(this.direction);

        this.lineOfSightLength = Math.max(camera.canvasWidth,camera.canvasHeight)*2;
        this.lineOfSightEndX = this.x+this.lineOfSightLength*Math.cos(this.direction);
        this.lineOfSightEndY = this.y+this.lineOfSightLength*Math.sin(this.direction);
    }
    updateLineCollisionInfo(){
        this.collisionInfo = CollisionChecker.getLineCollisionInfo([this.cannonEndX,this.cannonEndY],[Math.cos(this.direction),Math.sin(this.direction)]);
        if(this.collisionInfo==null){
            console.log('collision info: null');
        }else{
            console.log('collision info: ' + this.collisionInfo.collisionPoint[0] + ' , ' + this.collisionInfo.collisionPoint[1]);
        }
        
        // if(this.collisionInfo!=null){
        //     this.lineOfSightEndX = this.collisionInfo.collisionPoint[0];
        //     this.lineOfSightEndY = this.collisionInfo.collisionPoint[1];
        // }
    }
    giveFireCommand(){
        if(this.timeSinceLastFire>=this.fireCooldown){
            this.fire();
        }
    }
    fire(){
        this.timeSinceLastFire = 0;
        let projectileSpeed = 15;
        let projectileSize = 5;
        let projectileDamage = 10;
        let projectile = new BasicProjectile(this.cannonEndX,this.cannonEndY,projectileSpeed*Math.cos(this.direction),projectileSpeed*Math.sin(this.direction),projectileSize,projectileDamage);
        this.world.add(projectile);
    }

	drawCanvas(ctx){
        ctx.strokeStyle = "rgba(255, 0, 0, 0.3)";
        ctx.lineWidth = 1;
        if(this.collisionInfo==null){
            CtxAlgs.drawDottedLine(this.cannonEndX,this.cannonEndY,this.lineOfSightEndX,this.lineOfSightEndY,ctx,[13,15]);
        }else{
            CtxAlgs.drawDottedLine(this.cannonEndX,this.cannonEndY,this.collisionInfo.collisionPoint[0],this.collisionInfo.collisionPoint[1],ctx,[13,15]);
        }
        

        ctx.fillStyle = 'grey';
        ctx.strokeStyle = 'grey';
        ctx.lineWidth = 10;
        
        CtxAlgs.drawLine(this.x,this.y,this.cannonEndX,this.cannonEndY,ctx);
	}

    toString(){
        return "Cannon";
    }

}