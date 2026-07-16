class Cannon{

	constructor(){
        this.direction = -3*Math.PI/2;
        this.length = 100;
        this.fireCooldown = 8;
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
        

        if(this.world.worldView.currentButtonDown!='none'){
            this.giveFireCommand();
        }

        this.timeSinceLastFire += 1;
    }
    mouseButtonDown(buttonType){
        this.giveFireCommand();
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
        ctx.strokeStyle = "rgba(255, 0, 0, 0.2)";
        ctx.lineWidth = 1;
        CtxAlgs.drawDottedLine(this.cannonEndX,this.cannonEndY,this.lineOfSightEndX,this.lineOfSightEndY,ctx,[13,15]);

        ctx.fillStyle = 'grey';
        ctx.strokeStyle = 'grey';
        ctx.lineWidth = 10;
        CtxAlgs.drawLine(this.x,this.y,this.cannonEndX,this.cannonEndY,ctx);
	}

    toString(){
        return "Cannon";
    }

}